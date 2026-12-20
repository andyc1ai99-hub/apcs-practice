import json
import subprocess
import os
import sys
import sqlite3
import re
import time
import secrets
from datetime import datetime, timedelta, timezone
import requests
from dotenv import load_dotenv
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from fastapi import FastAPI, HTTPException, Query, Header, Depends, Request
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional, Dict, Any, Union
from fastapi.responses import HTMLResponse, RedirectResponse, FileResponse

from fetch_zerojudge import fetch_problem, make_preview_html, render_preview_html

import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("apcs_practice")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(BASE_DIR, ".env")
load_dotenv(ENV_PATH)


def get_google_client_id() -> str:
    if os.path.exists(ENV_PATH):
        load_dotenv(ENV_PATH, override=True)
    return os.getenv("GOOGLE_CLIENT_ID", "").strip()


GOOGLE_CLIENT_ID = get_google_client_id()
if not GOOGLE_CLIENT_ID:
    logger.warning("[警告] 未設定 GOOGLE_CLIENT_ID 環境變數，Google 登入功能將無法完成驗證。請在 .env 中設定。")

app = FastAPI(title="APCS 學習小幫手")


_pending_localstorage_migrations: Dict[str, Dict[str, Any]] = {}


def _build_127_migration_html(port: Optional[int], query: str) -> str:
    target_base = f"http://localhost:{port}/" if port else "http://localhost/"
    suffix = f"&{query}" if query else ""
    plain_target = f"{target_base}?{query}" if query else target_base
    return f"""<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="UTF-8">
<title>正在搬移舊版學習紀錄…</title>
</head>
<body style="font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif; display:flex; align-items:center; justify-content:center; min-height:100vh; background:#F9FAFB; color:#111827;">
  <div style="text-align:center; padding:24px;">
    <h2>🔄 正在檢查並搬移舊版學習紀錄…</h2>
    <p style="color:#6B7280;">完成後將自動前往 {target_base}</p>
  </div>
  <script>
    (async function() {{
      const targetBase = {json.dumps(target_base)};
      const plainTarget = {json.dumps(plain_target)};
      const extraQuery = {json.dumps(suffix)};
      try {{
        const items = {{}};
        let count = 0;
        for (let i = 0; i < localStorage.length; i++) {{
          const k = localStorage.key(i);
          if (!k || k === 'apcs_auth_token') continue;
          if (k.startsWith('apcs_') || k.startsWith('saved_code_')) {{
            items[k] = localStorage.getItem(k);
            count++;
          }}
        }}
        if (count > 0) {{
          try {{
            await fetch('/api/local/state', {{
              method: 'POST',
              headers: {{ 'Content-Type': 'application/json' }},
              body: JSON.stringify({{ items }})
            }});
          }} catch (syncErr) {{}}
          const res = await fetch('/api/migrate-localstorage', {{
            method: 'POST',
            headers: {{ 'Content-Type': 'application/json' }},
            body: JSON.stringify({{ items }})
          }});
          if (res.ok) {{
            const data = await res.json();
            if (data && data.mid) {{
              window.location.replace(targetBase + '?migrate_id=' + encodeURIComponent(data.mid) + extraQuery);
              return;
            }}
          }}
        }}
      }} catch (e) {{
        console.warn('localStorage migration skipped:', e);
      }}
      window.location.replace(plainTarget);
    }})();
  </script>
</body>
</html>"""


@app.middleware("http")
async def add_google_gsi_headers(request: Request, call_next):
    # 若瀏覽器透過舊書籤 127.0.0.1 開啟首頁，自動搬移 localStorage 紀錄後再導向 localhost
    host = (request.headers.get("host") or "").lower()
    accept = (request.headers.get("accept") or "").lower()
    if (
        request.method == "GET"
        and request.url.path == "/"
        and host.startswith("127.0.0.1")
        and "text/html" in accept
    ):
        return HTMLResponse(content=_build_127_migration_html(request.url.port, request.url.query))

    response = await call_next(request)
    # Google Identity Services 彈窗與來源驗證建議標頭
    response.headers.setdefault("Cross-Origin-Opener-Policy", "same-origin-allow-popups")
    response.headers.setdefault("Referrer-Policy", "no-referrer-when-downgrade")
    return response

ZEROJUDGE_LIST_API = "https://zerojudge.tw/Problems.api"
_last_zerojudge_request = 0.0
_zerojudge_preview_cache = {}


def zerojudge_get(url, params):
    global _last_zerojudge_request
    elapsed = time.monotonic() - _last_zerojudge_request
    if elapsed < 2:
        time.sleep(2 - elapsed)
    response = requests.get(
        url,
        params=params,
        headers={
            "Accept": "application/json",
            "User-Agent": "APCS-Practice-Importer/1.0",
        },
        timeout=20,
    )
    _last_zerojudge_request = time.monotonic()
    response.raise_for_status()
    return response.json()


def load_local_problems():
    with open("data/problems.json", "r", encoding="utf-8") as file:
        return json.load(file)


def get_zerojudge_id(problem):
    if problem.get("zerojudge_id"):
        return problem["zerojudge_id"].lower()
    match = re.search(r"problemid=([A-Za-z]\d+)", problem.get("source_url", ""))
    return match.group(1).lower() if match else ""


def infer_exam_year(result):
    source_text = " ".join([result.get("title", ""), *result.get("references", [])])
    match = re.search(r"20\d{2}", source_text)
    return int(match.group()) if match else None


NEW_APCS_BANDS = {
    "初級": 2,
    "中級": 3,
    "中高級": 4,
    "高級": 5,
}


def infer_difficulty_band(result):
    source_text = " ".join([result.get("title", ""), *result.get("references", []), *result.get("tags", [])])
    for band in NEW_APCS_BANDS:
        if band in source_text:
            return band
    return None


def infer_apcs_level(result):
    difficulty_band = infer_difficulty_band(result)
    if difficulty_band:
        return NEW_APCS_BANDS[difficulty_band]
    source_text = " ".join([result.get("title", ""), *result.get("references", [])])
    title_match = re.match(r"\s*([1-4])(?:[.)、]|\s)", result.get("title", ""))
    if title_match:
        return int(title_match.group(1)) + 1
    match = re.search(r"(?:第|[- ])([1-4])(?:題|$|[^0-9])", source_text)
    if match:
        return int(match.group(1)) + 1
    chinese_match = re.search(r"第([一二三四])題", source_text)
    if chinese_match:
        return {"一": 2, "二": 3, "三": 4, "四": 5}[chinese_match.group(1)]
    return 3


def convert_zerojudge_problem(result, problem_id):
    original = result["original"]
    content = make_preview_html(original["content_html"])
    input_html = make_preview_html(original["input_html"])
    output_html = make_preview_html(original["output_html"])
    description_parts = [
        part for part in [
            content,
            "### 輸入說明\n\n" + input_html,
            "### 輸出說明\n\n" + output_html,
        ] if part
    ]
    return {
        "id": 0,
        "level": infer_apcs_level(result),
        "difficulty_band": infer_difficulty_band(result),
        "title": result["title"],
        "description": "\n\n".join(description_parts),
        "sample_input": "\n\n---\n\n".join(original["sample_inputs"]),
        "sample_output": "\n\n---\n\n".join(original["sample_outputs"]),
        "hint": "",
        "solution": "",
        "category": "apcs_exam",
        "exam_year": infer_exam_year(result),
        "source": f"ZeroJudge {problem_id}",
        "source_url": result["source_url"],
        "zerojudge_id": problem_id,
        "references": result.get("references", []),
    }

DB_PATH = os.path.join(BASE_DIR, "data", "apcs.db")
def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, content TEXT)")
    conn.commit()
    conn.close()

init_db()

USERS_DB_PATH = os.path.join(BASE_DIR, "data", "users.db")


def init_users_db():
    os.makedirs(os.path.dirname(USERS_DB_PATH), exist_ok=True)
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS users (
            uid TEXT PRIMARY KEY,
            email TEXT,
            name TEXT,
            created_at TEXT
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS sessions (
            token TEXT PRIMARY KEY,
            uid TEXT,
            expires_at TEXT,
            FOREIGN KEY (uid) REFERENCES users(uid)
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS user_notes (
            uid TEXT,
            note_id TEXT,
            content TEXT,
            PRIMARY KEY (uid, note_id)
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS user_data (
            uid TEXT,
            data_key TEXT,
            data_json TEXT,
            PRIMARY KEY (uid, data_key)
        )
    """)
    conn.commit()
    conn.close()


init_users_db()

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")


class GoogleAuthRequest(BaseModel):
    credential: Optional[str] = None
    token: Optional[str] = None

    @property
    def id_token_str(self) -> str:
        return (self.credential or self.token or "").strip()


class NoteRequest(BaseModel):
    id: str
    content: str


class UserSyncRequest(BaseModel):
    completed: Optional[Dict[str, Any]] = None
    verified: Optional[Dict[str, Any]] = None
    apcs_completed: Optional[Dict[str, Any]] = None
    apcs_zerojudge_verified: Optional[Dict[str, Any]] = None
    notes: Optional[Union[Dict[str, Any], List[Dict[str, Any]]]] = None
    mode: Optional[str] = "merge"

class CodeExecutionRequest(BaseModel):
    code: str
    input_data: str = ""

class CodeExecutionResponse(BaseModel):
    stdout: str
    stderr: str
    success: bool


class ZeroJudgeImportRequest(BaseModel):
    problem_ids: List[str]

@app.get("/api/problems")
def get_problems():
    try:
        with open("data/problems.json", "r", encoding="utf-8") as f:
            problems = json.load(f)
        # Return summary without solutions
        summary = [
            {
                "id": p["id"],
                "title": p["title"],
                "level": p["level"],
                "difficulty_band": p.get("difficulty_band"),
                "category": p.get("category", "warmup"),
                "exam_year": p.get("exam_year"),
                "week": p.get("week"),
                "week_title": p.get("week_title"),
                "stage": p.get("stage"),
                "target_exam": p.get("target_exam")
            }
            for p in problems
        ]
        return summary
    except FileNotFoundError:
        return []

@app.get("/api/problems/{problem_id}")
def get_problem(problem_id: int):
    try:
        with open("data/problems.json", "r", encoding="utf-8") as f:
            problems = json.load(f)
        for p in problems:
            if p["id"] == problem_id:
                return p
        raise HTTPException(status_code=404, detail="Problem not found")
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Database not found")

@app.get("/api/concepts")
def get_concepts():
    try:
        with open("data/concept_problems.json", "r", encoding="utf-8") as f:
            concepts = json.load(f)
        summary = [{"id": c["id"], "title": f"觀念題 {c['id']} ({c.get('source_concept_id')}-AI)" if str(c.get('description', '')).startswith('[AI]') else f"觀念題 {c['id']}", "level": c.get('level', '未知'), "is_ai": str(c.get('description', '')).startswith('[AI]'), "source_concept_id": c.get('source_concept_id')} for c in concepts]
        return summary
    except FileNotFoundError:
        return []

@app.get("/api/concepts/{concept_id}")
def get_concept(concept_id: int):
    try:
        with open("data/concept_problems.json", "r", encoding="utf-8") as f:
            concepts = json.load(f)
        for c in concepts:
            if c["id"] == concept_id:
                result = dict(c)
                result["is_ai"] = str(c.get("description", "")).startswith("[AI]")

                # 原始觀念題可直接找到由它延伸出的所有 AI 題目。
                # AI 題目的 source_concept_id 會指向原始題號。
                if not result["is_ai"]:
                    result["related_ai_questions"] = [
                        {
                            "id": ai["id"],
                            "title": f"觀念題 {ai['id']} ({ai.get('source_concept_id')}-AI)",
                            "level": ai.get("level", "未知"),
                            "source_concept_id": ai.get("source_concept_id")
                        }
                        for ai in concepts
                        if str(ai.get("description", "")).startswith("[AI]")
                        and ai.get("source_concept_id") == concept_id
                    ]
                else:
                    result["related_ai_questions"] = []

                return result
        raise HTTPException(status_code=404, detail="Concept not found")
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail="Database not found")


@app.get("/api/zerojudge/list")
def get_zerojudge_list(page: int = Query(1, ge=1)):
    try:
        payload = zerojudge_get(ZEROJUDGE_LIST_API, {"tag": "APCS", "page": page})
        data = payload.get("data", payload)
        local_ids = {get_zerojudge_id(problem): problem["id"] for problem in load_local_problems()}
        return {
            "page": data.get("pagenum", page),
            "last_page": data.get("lastpage", 1),
            "items": [
                {
                    "problem_id": item["problemid"],
                    "title": item.get("title", "").strip(),
                    "tags": item.get("tags", []),
                    "updated_at_ms": item.get("updatetimeMs"),
                    "difficulty": item.get("difficulty", 0),
                    "references": item.get("reference", []),
                    "already_imported": item["problemid"].lower() in local_ids,
                    "local_problem_id": local_ids.get(item["problemid"].lower()),
                }
                for item in data.get("problems", [])
            ],
        }
    except requests.RequestException as exc:
        raise HTTPException(status_code=502, detail=f"ZeroJudge 清單讀取失敗：{exc}")


@app.get("/api/zerojudge/preview/{problem_id}")
def get_zerojudge_preview(problem_id: str):
    if not re.fullmatch(r"[A-Za-z]\d+", problem_id):
        raise HTTPException(status_code=400, detail="題號格式不正確")
    try:
        global _last_zerojudge_request
        normalized_id = problem_id.lower()
        result = _zerojudge_preview_cache.get(normalized_id)
        if result is None:
            elapsed = time.monotonic() - _last_zerojudge_request
            if elapsed < 2:
                time.sleep(2 - elapsed)
            result = fetch_problem(normalized_id)
            _last_zerojudge_request = time.monotonic()
            _zerojudge_preview_cache[normalized_id] = result
        return {
            "problem_id": result["problem_id"],
            "title": result["title"],
            "preview_url": f"/zerojudge/preview/{result['problem_id']}",
        }
    except (requests.RequestException, RuntimeError, KeyError) as exc:
        raise HTTPException(status_code=502, detail=f"ZeroJudge 題目擷取失敗：{exc}")


@app.get("/zerojudge/preview/{problem_id}", response_class=HTMLResponse)
def show_zerojudge_preview(problem_id: str):
    if not re.fullmatch(r"[A-Za-z]\d+", problem_id):
        raise HTTPException(status_code=400, detail="題號格式不正確")
    try:
        normalized_id = problem_id.lower()
        result = _zerojudge_preview_cache.get(normalized_id)
        if result is None:
            result = fetch_problem(normalized_id)
            _zerojudge_preview_cache[normalized_id] = result
        return HTMLResponse(render_preview_html(result))
    except (requests.RequestException, RuntimeError, KeyError) as exc:
        raise HTTPException(status_code=502, detail=f"ZeroJudge 題目預覽失敗：{exc}")


@app.post("/api/zerojudge/import")
def import_zerojudge_problems(request: ZeroJudgeImportRequest):
    problems = load_local_problems()
    existing_ids = {get_zerojudge_id(problem) for problem in problems}
    next_id = max((problem.get("id", 0) for problem in problems), default=0) + 1
    imported = []
    skipped = []

    for problem_id in request.problem_ids:
        normalized_id = problem_id.lower()
        if not re.fullmatch(r"[a-z]\d+", normalized_id):
            raise HTTPException(status_code=400, detail=f"題號格式不正確：{problem_id}")
        if normalized_id in existing_ids:
            skipped.append(normalized_id)
            continue

        try:
            global _last_zerojudge_request
            result = _zerojudge_preview_cache.get(normalized_id)
            if result is None:
                elapsed = time.monotonic() - _last_zerojudge_request
                if elapsed < 2:
                    time.sleep(2 - elapsed)
                result = fetch_problem(normalized_id)
                _last_zerojudge_request = time.monotonic()
                _zerojudge_preview_cache[normalized_id] = result
            problem = convert_zerojudge_problem(result, normalized_id)
            problem["id"] = next_id
            problems.append(problem)
            existing_ids.add(normalized_id)
            imported.append({
                "problem_id": normalized_id,
                "local_id": next_id,
                "year": problem["exam_year"],
                "level": problem["level"],
            })
            next_id += 1
        except (requests.RequestException, RuntimeError, KeyError) as exc:
            raise HTTPException(status_code=502, detail=f"{normalized_id} 擷取失敗：{exc}")

    with open("data/problems.json", "w", encoding="utf-8") as file:
        json.dump(problems, file, ensure_ascii=False, indent=4)
    return {"imported": imported, "skipped": skipped}

@app.post("/api/execute", response_model=CodeExecutionResponse)
def execute_code(req: CodeExecutionRequest):
    try:
        # Run the python code with the current interpreter and UTF-8 encoding
        custom_env = os.environ.copy()
        custom_env["PYTHONIOENCODING"] = "utf-8"
        process = subprocess.run(
            [sys.executable, "-c", req.code],
            input=req.input_data,
            text=True,
            capture_output=True,
            timeout=5,
            env=custom_env,
            encoding="utf-8",
            errors="replace"
        )
        return CodeExecutionResponse(
            stdout=process.stdout,
            stderr=process.stderr,
            success=process.returncode == 0
        )
    except subprocess.TimeoutExpired:
        return CodeExecutionResponse(
            stdout="",
            stderr="Execution timed out (5 seconds).",
            success=False
        )
    except Exception as e:
        return CodeExecutionResponse(
            stdout="",
            stderr=str(e),
            success=False
        )

def get_current_uid(
    authorization: Optional[str] = Header(None),
    x_session_token: Optional[str] = Header(None)
) -> str:
    token = None
    if x_session_token:
        token = x_session_token.strip()
    elif authorization:
        if authorization.startswith("Bearer "):
            token = authorization[7:].strip()
        else:
            token = authorization.strip()

    if not token:
        raise HTTPException(status_code=401, detail="未提供認證權杖，請先登入")

    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        """
        SELECT s.uid, s.expires_at
        FROM sessions s
        WHERE s.token = ?
        """,
        (token,)
    )
    row = cursor.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=401, detail="無效的登入憑證或工作階段已結束")

    uid, expires_at = row
    if expires_at:
        try:
            exp = datetime.fromisoformat(expires_at)
            now = datetime.now(timezone.utc)
            if exp.tzinfo is None:
                exp = exp.replace(tzinfo=timezone.utc)
            if now > exp:
                raise HTTPException(status_code=401, detail="工作階段已過期，請重新登入")
        except ValueError:
            pass

    return uid


def _read_legacy_apcs_db_notes() -> Dict[str, str]:
    """讀取舊版 data/apcs.db 的 notes 資料表，讓匯入的舊版記事本資料能自動顯示"""
    if not os.path.exists(DB_PATH):
        return {}
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='notes'")
        if not cursor.fetchone():
            conn.close()
            return {}
        cursor.execute("SELECT id, content FROM notes WHERE content IS NOT NULL AND TRIM(content) != ''")
        rows = cursor.fetchall()
        conn.close()
        return {str(r[0]): str(r[1]) for r in rows}
    except Exception:
        return {}


@app.get("/api/notes/{note_id}")
def get_note(note_id: str, uid: str = Depends(get_current_uid)):
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT content FROM user_notes WHERE uid = ? AND note_id = ?", (uid, note_id))
    row = cursor.fetchone()
    conn.close()
    if row:
        return {"id": note_id, "content": row[0]}
    legacy_notes = _read_legacy_apcs_db_notes()
    if note_id in legacy_notes:
        return {"id": note_id, "content": legacy_notes[note_id]}
    return {"id": note_id, "content": ""}


@app.post("/api/notes")
def save_note(note: NoteRequest, uid: str = Depends(get_current_uid)):
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    if note.content and note.content.strip():
        cursor.execute(
            "INSERT OR REPLACE INTO user_notes (uid, note_id, content) VALUES (?, ?, ?)",
            (uid, note.id, note.content)
        )
    else:
        cursor.execute(
            "DELETE FROM user_notes WHERE uid = ? AND note_id = ?",
            (uid, note.id)
        )
    conn.commit()
    conn.close()
    return {"success": True, "id": note.id, "content": note.content}


@app.get("/api/notes")
def get_all_notes(uid: str = Depends(get_current_uid)):
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT note_id, content FROM user_notes WHERE uid = ? AND TRIM(content) != ''", (uid,))
    rows = cursor.fetchall()
    conn.close()
    merged = _read_legacy_apcs_db_notes()
    for note_id, content in rows:
        merged[note_id] = content
    return merged


@app.delete("/api/notes")
def clear_notes(uid: str = Depends(get_current_uid)):
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM user_notes WHERE uid = ?", (uid,))
    deleted = cursor.rowcount
    conn.commit()
    conn.close()
    return {"success": True, "deleted": deleted}


@app.get("/api/user/data")
def get_user_data(uid: str = Depends(get_current_uid)):
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT data_key, data_json FROM user_data WHERE uid = ?", (uid,))
    data_rows = cursor.fetchall()
    cursor.execute("SELECT note_id, content FROM user_notes WHERE uid = ?", (uid,))
    notes_rows = cursor.fetchall()
    conn.close()

    completed = {}
    verified = {}
    extra_data = {}

    for key, data_json in data_rows:
        try:
            val = json.loads(data_json)
        except Exception:
            val = data_json

        if key in ("completed", "apcs_completed"):
            if isinstance(val, dict):
                completed.update(val)
        elif key in ("verified", "apcs_verified", "apcs_zerojudge_verified"):
            if isinstance(val, dict):
                verified.update(val)
        else:
            extra_data[key] = val

    notes = {row[0]: row[1] for row in notes_rows}

    return {
        "completed": completed,
        "verified": verified,
        "apcs_completed": completed,
        "apcs_zerojudge_verified": verified,
        "notes": notes,
        **extra_data
    }


@app.post("/api/user/sync")
def sync_user_data(req: UserSyncRequest, uid: str = Depends(get_current_uid)):
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()

    completed_payload = req.completed if req.completed is not None else req.apcs_completed
    if completed_payload is not None:
        if req.mode == "overwrite":
            final_completed = completed_payload
        else:
            cursor.execute("SELECT data_json FROM user_data WHERE uid = ? AND data_key = 'completed'", (uid,))
            row = cursor.fetchone()
            existing_completed = json.loads(row[0]) if row and row[0] else {}
            existing_completed.update(completed_payload)
            final_completed = existing_completed

        cursor.execute(
            "INSERT OR REPLACE INTO user_data (uid, data_key, data_json) VALUES (?, 'completed', ?)",
            (uid, json.dumps(final_completed, ensure_ascii=False))
        )

    verified_payload = req.verified if req.verified is not None else req.apcs_zerojudge_verified
    if verified_payload is not None:
        if req.mode == "overwrite":
            final_verified = verified_payload
        else:
            cursor.execute("SELECT data_json FROM user_data WHERE uid = ? AND data_key = 'verified'", (uid,))
            row = cursor.fetchone()
            existing_verified = json.loads(row[0]) if row and row[0] else {}
            existing_verified.update(verified_payload)
            final_verified = existing_verified

        cursor.execute(
            "INSERT OR REPLACE INTO user_data (uid, data_key, data_json) VALUES (?, 'verified', ?)",
            (uid, json.dumps(final_verified, ensure_ascii=False))
        )

    if req.notes is not None:
        if isinstance(req.notes, dict):
            for note_id, content in req.notes.items():
                if content is not None and str(content).strip():
                    cursor.execute(
                        "INSERT OR REPLACE INTO user_notes (uid, note_id, content) VALUES (?, ?, ?)",
                        (uid, str(note_id), str(content))
                    )
        elif isinstance(req.notes, list):
            for item in req.notes:
                if isinstance(item, dict) and "id" in item:
                    note_id = str(item["id"])
                    content = str(item.get("content", ""))
                    if content.strip():
                        cursor.execute(
                            "INSERT OR REPLACE INTO user_notes (uid, note_id, content) VALUES (?, ?, ?)",
                            (uid, note_id, content)
                        )

    conn.commit()
    conn.close()

    return {"success": True, "message": "資料同步完成"}


@app.get("/api/auth/config")
def get_auth_config():
    return {
        "google_client_id": get_google_client_id(),
        "app_root": BASE_DIR,
    }


@app.post("/api/migrate-localstorage")
async def create_localstorage_migration(request: Request):
    now = time.time()
    # 清理超過 5 分鐘的暫存搬移資料
    expired = [k for k, v in _pending_localstorage_migrations.items() if now - v.get("ts", 0) > 300]
    for k in expired:
        _pending_localstorage_migrations.pop(k, None)
    try:
        payload = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="無效的搬移資料格式")
    items = payload.get("items") if isinstance(payload, dict) else None
    if not isinstance(items, dict):
        raise HTTPException(status_code=400, detail="缺少搬移項目")
    mid = secrets.token_urlsafe(16)
    _pending_localstorage_migrations[mid] = {"items": items, "ts": now}
    return {"mid": mid, "count": len(items)}


@app.get("/api/migrate-localstorage/{mid}")
def consume_localstorage_migration(mid: str):
    entry = _pending_localstorage_migrations.pop(mid, None)
    if not entry:
        raise HTTPException(status_code=404, detail="搬移資料不存在或已使用")
    return {"items": entry["items"]}


LOCAL_SHARED_UID = "__local_shared__"
LOCAL_SHARED_SKIP_KEYS = {"apcs_auth_token", "apcs_user_picture", "apcs_gemini_api_key"}
LOCAL_SHARED_MERGE_OBJ_KEYS = {
    "apcs_completed",
    "apcs_zerojudge_verified",
    "apcs_guest_notes",
    "apcs_chapter_checks",
}


def _attach_legacy_notes_to_local_items(items: Dict[str, str]) -> Dict[str, str]:
    legacy_notes = _read_legacy_apcs_db_notes()
    if not legacy_notes:
        return items
    current_notes: Dict[str, Any] = {}
    if "apcs_guest_notes" in items:
        try:
            parsed = json.loads(items["apcs_guest_notes"])
            if isinstance(parsed, dict):
                current_notes = parsed
        except Exception:
            pass
    merged_notes = dict(legacy_notes)
    merged_notes.update(current_notes)
    items["apcs_guest_notes"] = json.dumps(merged_notes, ensure_ascii=False)
    return items


def _merge_local_state_value(key: str, existing_val: Optional[str], incoming_val: str) -> str:
    if not existing_val:
        return incoming_val
    if key in LOCAL_SHARED_MERGE_OBJ_KEYS:
        try:
            old_obj = json.loads(existing_val)
            new_obj = json.loads(incoming_val)
            if isinstance(old_obj, dict) and isinstance(new_obj, dict):
                merged = dict(old_obj)
                merged.update(new_obj)
                return json.dumps(merged, ensure_ascii=False)
        except Exception:
            pass
    if key == "apcs_user_mistakes":
        try:
            old_arr = json.loads(existing_val)
            new_arr = json.loads(incoming_val)
            if isinstance(old_arr, list) and isinstance(new_arr, list):
                seen = {json.dumps(x, sort_keys=True, ensure_ascii=False) for x in old_arr}
                merged_arr = list(old_arr)
                for item in new_arr:
                    sig = json.dumps(item, sort_keys=True, ensure_ascii=False)
                    if sig not in seen:
                        merged_arr.append(item)
                        seen.add(sig)
                return json.dumps(merged_arr, ensure_ascii=False)
        except Exception:
            pass
    return incoming_val


@app.get("/api/local/state")
def get_local_shared_state():
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "SELECT data_key, data_json FROM user_data WHERE uid = ?",
        (LOCAL_SHARED_UID,),
    )
    items = {row[0]: row[1] for row in cursor.fetchall()}
    conn.close()
    items = _attach_legacy_notes_to_local_items(items)
    return {"items": items}


@app.post("/api/local/state")
async def sync_local_shared_state(request: Request):
    try:
        payload = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="無效的資料格式")

    incoming = payload.get("items") if isinstance(payload, dict) else None
    if not isinstance(incoming, dict):
        raise HTTPException(status_code=400, detail="缺少 items 欄位")

    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "SELECT data_key, data_json FROM user_data WHERE uid = ?",
        (LOCAL_SHARED_UID,),
    )
    existing = {row[0]: row[1] for row in cursor.fetchall()}
    existing = _attach_legacy_notes_to_local_items(existing)

    for k, v in incoming.items():
        if not isinstance(k, str) or k in LOCAL_SHARED_SKIP_KEYS:
            continue
        if not (k.startswith("apcs_") or k.startswith("saved_code_")):
            continue
        if v is None:
            continue
        val_str = v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)
        merged_val = _merge_local_state_value(k, existing.get(k), val_str)
        existing[k] = merged_val
        cursor.execute(
            "INSERT OR REPLACE INTO user_data (uid, data_key, data_json) VALUES (?, ?, ?)",
            (LOCAL_SHARED_UID, k, merged_val),
        )

    # 若從舊版 apcs.db 合併了記事本資料，也一併寫入 data/users.db
    if "apcs_guest_notes" in existing:
        cursor.execute(
            "INSERT OR REPLACE INTO user_data (uid, data_key, data_json) VALUES (?, ?, ?)",
            (LOCAL_SHARED_UID, "apcs_guest_notes", existing["apcs_guest_notes"]),
        )

    conn.commit()
    conn.close()
    return {"items": existing}


@app.post("/api/auth/google")
def auth_google(req: GoogleAuthRequest):
    token = req.id_token_str
    if not token:
        raise HTTPException(status_code=400, detail="缺少 Google 認證憑證 (credential)")

    client_id = get_google_client_id()
    if not client_id:
        raise HTTPException(
            status_code=500,
            detail="伺服器端尚未設定 GOOGLE_CLIENT_ID 環境變數，請在 .env 設定後重啟。"
        )

    try:
        idinfo = id_token.verify_oauth2_token(
            token,
            google_requests.Request(),
            client_id
        )
    except ValueError as e:
        raise HTTPException(status_code=401, detail=f"Google 憑證驗證失敗：{e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"憑證驗證過程發生錯誤：{e}")

    uid = idinfo.get("sub")
    if not uid:
        raise HTTPException(status_code=400, detail="無法從憑證取得使用者唯一識別碼 (sub)")

    email = idinfo.get("email", "")
    name = idinfo.get("name", "") or email or "Google 使用者"
    picture = idinfo.get("picture", "")
    now_iso = datetime.now(timezone.utc).isoformat()

    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT uid FROM users WHERE uid = ?", (uid,))
    exists = cursor.fetchone()
    if exists:
        cursor.execute(
            "UPDATE users SET email = ?, name = ? WHERE uid = ?",
            (email, name, uid)
        )
    else:
        cursor.execute(
            "INSERT INTO users (uid, email, name, created_at) VALUES (?, ?, ?, ?)",
            (uid, email, name, now_iso)
        )

    # 產生 Session Token (有效期限 7 天)
    session_token = secrets.token_hex(32)
    expires_at = (datetime.now(timezone.utc) + timedelta(days=7)).isoformat()
    cursor.execute(
        "INSERT INTO sessions (token, uid, expires_at) VALUES (?, ?, ?)",
        (session_token, uid, expires_at)
    )
    conn.commit()
    conn.close()

    return {
        "success": True,
        "token": session_token,
        "user": {
            "uid": uid,
            "email": email,
            "name": name,
            "picture": picture
        }
    }



@app.get("/api/auth/me")
def get_current_user(uid: str = Depends(get_current_uid)):
    conn = sqlite3.connect(USERS_DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        """
        SELECT email, name, created_at
        FROM users
        WHERE uid = ?
        """,
        (uid,)
    )
    row = cursor.fetchone()
    conn.close()

    if not row:
        raise HTTPException(status_code=401, detail="無效的使用者")

    email, name, created_at = row
    return {
        "uid": uid,
        "email": email,
        "name": name,
        "created_at": created_at
    }


@app.post("/api/auth/logout")
def logout(
    authorization: Optional[str] = Header(None),
    x_session_token: Optional[str] = Header(None)
):
    token = None
    if x_session_token:
        token = x_session_token.strip()
    elif authorization:
        if authorization.startswith("Bearer "):
            token = authorization[7:].strip()
        else:
            token = authorization.strip()

    if token:
        conn = sqlite3.connect(USERS_DB_PATH)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM sessions WHERE token = ?", (token,))
        conn.commit()
        conn.close()

    return {"success": True}


# Redirect root to index.html
@app.get("/")
def root():
    return RedirectResponse(url="/static/index.html")


@app.get("/api/download/project")
def download_project_archive():
    """供外部或本機使用者直接下載整包專案原始碼壓縮檔"""
    base_dir = os.path.dirname(os.path.abspath(__file__))
    current_ver = "1.1.1"
    try:
        ver_file = os.path.join(base_dir, "version.json")
        if os.path.exists(ver_file):
            with open(ver_file, "r", encoding="utf-8") as vf:
                current_ver = json.load(vf).get("version", current_ver)
    except Exception:
        pass

    zip_filename = f"APCS_練習器_v{current_ver}.zip"
    zip_path = os.path.join(base_dir, zip_filename)
    if not os.path.exists(zip_path):
        zip_path = os.path.join(base_dir, "static", zip_filename)
    if not os.path.exists(zip_path):
        # 尋找目錄下任何可用的 zip 包作為 fallback
        candidates = [f for f in os.listdir(base_dir) if f.startswith("APCS_練習器") and f.endswith(".zip")]
        if candidates:
            zip_filename = candidates[0]
            zip_path = os.path.join(base_dir, zip_filename)
        else:
            raise HTTPException(status_code=404, detail="專案壓縮包不存在，請先執行打包腳本。")
    return FileResponse(
        path=zip_path,
        filename=zip_filename,
        media_type="application/zip"
    )


