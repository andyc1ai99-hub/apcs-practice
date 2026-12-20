from __future__ import annotations
import json
import os
import shutil
import sqlite3
import threading
from datetime import datetime
from pathlib import Path
import tkinter as tk
from tkinter import filedialog, messagebox, ttk

APP_ROOT = Path(__file__).resolve().parents[1]
CURRENT_DATA_DIR = APP_ROOT / "data"
CURRENT_USERS_DB = CURRENT_DATA_DIR / "users.db"
CURRENT_APCS_DB = CURRENT_DATA_DIR / "apcs.db"
LOCAL_SHARED_UID = "__local_shared__"

SKIP_DIR_NAMES = {
    ".git",
    "__pycache__",
    "node_modules",
    ".venv",
    "venv",
    "$RECYCLE.BIN",
    "System Volume Information",
}


def inspect_db_file(db_path: Path) -> dict | None:
    """檢查單一 SQLite 檔案是否包含記事本資料（支援 apcs.db / users.db 各版本格式）"""
    try:
        conn = sqlite3.connect(f"file:{db_path}?mode=ro", uri=True)
    except Exception:
        try:
            conn = sqlite3.connect(str(db_path))
        except Exception:
            return None

    notes: dict[str, str] = {}
    sources: list[str] = []
    completed_count = 0

    try:
        cur = conn.cursor()
        cur.execute("SELECT name FROM sqlite_master WHERE type='table'")
        tables = {row[0] for row in cur.fetchall()}
        if not tables:
            return None

        # 1. 舊版 apcs.db: notes(id, content)
        if "notes" in tables:
            try:
                cur.execute("SELECT id, content FROM notes WHERE content IS NOT NULL AND TRIM(content) != ''")
                rows = cur.fetchall()
                if rows:
                    for nid, content in rows:
                        notes[str(nid)] = str(content)
                    sources.append(f"notes表({len(rows)}則)")
            except Exception:
                pass

        # 2. 新版 users.db: user_notes(uid, note_id, content)
        if "user_notes" in tables:
            try:
                cur.execute("SELECT note_id, content FROM user_notes WHERE content IS NOT NULL AND TRIM(content) != ''")
                rows = cur.fetchall()
                if rows:
                    for nid, content in rows:
                        notes[str(nid)] = str(content)
                    sources.append(f"user_notes表({len(rows)}則)")
            except Exception:
                pass

        # 3. 共享本機狀態 / user_data 中的 apcs_guest_notes 與完成題數
        if "user_data" in tables:
            try:
                cur.execute("SELECT data_key, data_json FROM user_data WHERE data_key IN ('apcs_guest_notes', 'apcs_completed')")
                for data_key, data_json in cur.fetchall():
                    if not data_json:
                        continue
                    try:
                        parsed = json.loads(data_json)
                    except Exception:
                        continue
                    if data_key == "apcs_guest_notes" and isinstance(parsed, dict):
                        valid = {str(k): str(v) for k, v in parsed.items() if v is not None and str(v).strip()}
                        if valid:
                            notes.update(valid)
                            sources.append(f"guest_notes({len(valid)}則)")
                    elif data_key == "apcs_completed" and isinstance(parsed, dict):
                        completed_count = max(completed_count, sum(1 for v in parsed.values() if v))
            except Exception:
                pass
    except Exception:
        return None
    finally:
        try:
            conn.close()
        except Exception:
            pass

    if not notes and not sources and completed_count == 0 and db_path.name.lower() not in {"apcs.db", "users.db"}:
        return None

    stat = db_path.stat()
    mtime_str = datetime.fromtimestamp(stat.st_mtime).strftime("%Y-%m-%d %H:%M")
    preview = ""
    if notes:
        first_k, first_v = next(iter(notes.items()))
        one_line = " ".join(first_v.split())
        preview = f"[{first_k}] {one_line[:45]}" + ("…" if len(one_line) > 45 else "")

    return {
        "path": db_path,
        "mtime": stat.st_mtime,
        "mtime_str": mtime_str,
        "notes": notes,
        "note_count": len(notes),
        "completed_count": completed_count,
        "sources": " + ".join(sources) if sources else "無筆記資料",
        "preview": preview,
    }


def scan_directory(root_dir: Path, progress_cb=None) -> list[dict]:
    results: list[dict] = []
    scanned = 0
    for dirpath, dirnames, filenames in os.walk(root_dir):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIR_NAMES]
        for fname in filenames:
            lower = fname.lower()
            if not (lower.endswith(".db") or lower.endswith(".sqlite") or lower.endswith(".sqlite3") or lower.endswith(".db.bak")):
                continue
            fpath = Path(dirpath) / fname
            scanned += 1
            if progress_cb and scanned % 5 == 0:
                progress_cb(f"正在掃描…已檢查 {scanned} 個資料庫檔案")
            info = inspect_db_file(fpath)
            if info:
                results.append(info)

    # 有筆記的排最前面，其次依筆記數與修改時間排序
    results.sort(key=lambda r: (r["note_count"] > 0, r["note_count"], r["mtime"]), reverse=True)
    return results


def import_notes_into_current_db(notes: dict[str, str]) -> tuple[int, int]:
    """將選取的筆記安全合併匯入目前新版的 data/users.db 與 data/apcs.db"""
    CURRENT_DATA_DIR.mkdir(parents=True, exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")

    # 備份現有資料庫
    for db_file in (CURRENT_USERS_DB, CURRENT_APCS_DB):
        if db_file.exists():
            shutil.copy2(db_file, CURRENT_DATA_DIR / f"{db_file.name}.{ts}.bak")

    # 1. 寫入 data/apcs.db (notes 表)
    conn_apcs = sqlite3.connect(str(CURRENT_APCS_DB))
    cur_apcs = conn_apcs.cursor()
    cur_apcs.execute("CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, content TEXT)")
    for nid, content in notes.items():
        if content and content.strip():
            cur_apcs.execute(
                "INSERT OR REPLACE INTO notes (id, content) VALUES (?, ?)",
                (nid, content),
            )
    conn_apcs.commit()
    conn_apcs.close()

    # 2. 寫入 data/users.db (共享本機 apcs_guest_notes + 既有 Google 帳號 user_notes)
    conn_u = sqlite3.connect(str(CURRENT_USERS_DB))
    cur_u = conn_u.cursor()
    cur_u.execute("""
        CREATE TABLE IF NOT EXISTS users (
            uid TEXT PRIMARY KEY,
            email TEXT,
            name TEXT,
            created_at TEXT
        )
    """)
    cur_u.execute("""
        CREATE TABLE IF NOT EXISTS user_notes (
            uid TEXT,
            note_id TEXT,
            content TEXT,
            PRIMARY KEY (uid, note_id)
        )
    """)
    cur_u.execute("""
        CREATE TABLE IF NOT EXISTS user_data (
            uid TEXT,
            data_key TEXT,
            data_json TEXT,
            PRIMARY KEY (uid, data_key)
        )
    """)

    # 合併進 __local_shared__ 的 apcs_guest_notes
    cur_u.execute(
        "SELECT data_json FROM user_data WHERE uid = ? AND data_key = 'apcs_guest_notes'",
        (LOCAL_SHARED_UID,),
    )
    row = cur_u.fetchone()
    existing_guest: dict[str, str] = {}
    if row and row[0]:
        try:
            parsed = json.loads(row[0])
            if isinstance(parsed, dict):
                existing_guest = parsed
        except Exception:
            pass

    merged_guest = dict(existing_guest)
    merged_guest.update(notes)
    cur_u.execute(
        "INSERT OR REPLACE INTO user_data (uid, data_key, data_json) VALUES (?, 'apcs_guest_notes', ?)",
        (LOCAL_SHARED_UID, json.dumps(merged_guest, ensure_ascii=False)),
    )

    # 也合併進目前已存在的 Google 使用者帳號（不覆蓋已有非空內容）
    cur_u.execute("SELECT uid FROM users")
    uids = [r[0] for r in cur_u.fetchall()]
    for uid in uids:
        for nid, content in notes.items():
            if not content or not content.strip():
                continue
            cur_u.execute(
                "SELECT content FROM user_notes WHERE uid = ? AND note_id = ?",
                (uid, nid),
            )
            ex = cur_u.fetchone()
            if not ex or not (ex[0] or "").strip():
                cur_u.execute(
                    "INSERT OR REPLACE INTO user_notes (uid, note_id, content) VALUES (?, ?, ?)",
                    (uid, nid, content),
                )

    conn_u.commit()
    conn_u.close()
    return len(notes), len(uids)


def run_gui():
    root = tk.Tk()
    root.title("🔍 APCS 舊版資料庫筆記本掃描與匯入工具")
    root.geometry("880x620")
    root.minsize(760, 520)
    root.configure(bg="#F8FAFC")

    header = tk.Frame(root, bg="#1D4ED8", padx=20, pady=14)
    header.pack(fill="x", side="top")
    tk.Label(
        header,
        text="🔍 掃描各版本資料庫並匯入筆記本",
        font=("Microsoft JhengHei", 16, "bold"),
        fg="white",
        bg="#1D4ED8",
    ).pack(anchor="w")
    tk.Label(
        header,
        text=f"目前新版資料庫目錄：{CURRENT_DATA_DIR}",
        font=("Microsoft JhengHei", 9),
        fg="#DBEAFE",
        bg="#1D4ED8",
    ).pack(anchor="w", pady=(2, 0))

    bottom = tk.Frame(root, bg="#F1F5F9", padx=20, pady=12)
    bottom.pack(fill="x", side="bottom")

    body = tk.Frame(root, bg="#F8FAFC", padx=20, pady=14)
    body.pack(fill="both", expand=True)

    # 掃描控制列
    ctrl = tk.Frame(body, bg="#F8FAFC")
    ctrl.pack(fill="x", pady=(0, 10))

    dir_var = tk.StringVar(value=str(APP_ROOT.parent))
    tk.Label(ctrl, text="掃描資料夾：", font=("Microsoft JhengHei", 10), bg="#F8FAFC", fg="#1E293B").pack(side="left")
    tk.Entry(ctrl, textvariable=dir_var, font=("Microsoft JhengHei", 9), width=52).pack(side="left", padx=(6, 6), fill="x", expand=True)

    status_var = tk.StringVar(value="請選擇包含多個 APCS 舊版本的上層資料夾（例如桌面或下載資料夾），再按「開始掃描」。")
    results_store: list[dict] = []

    def browse_folder():
        chosen = filedialog.askdirectory(title="選擇要掃描的上層資料夾（可包含多個 APCS 版本）", initialdir=dir_var.get() or str(APP_ROOT.parent))
        if chosen:
            dir_var.set(chosen)

    tk.Button(ctrl, text="📁 選擇資料夾", font=("Microsoft JhengHei", 9), command=browse_folder).pack(side="left", padx=(0, 6))

    # 結果清單
    columns = ("notes", "completed", "mtime", "sources", "path")
    tree_frame = tk.Frame(body, bg="#FFFFFF", relief="solid", bd=1)
    tree_frame.pack(fill="both", expand=True, pady=(0, 10))

    tree = ttk.Treeview(tree_frame, columns=columns, show="headings", height=9)
    tree.heading("notes", text="筆記筆數")
    tree.heading("completed", text="完成題數")
    tree.heading("mtime", text="最後修改時間")
    tree.heading("sources", text="筆記來源表")
    tree.heading("path", text="資料庫檔案路徑")

    tree.column("notes", width=80, anchor="center")
    tree.column("completed", width=80, anchor="center")
    tree.column("mtime", width=130, anchor="center")
    tree.column("sources", width=160, anchor="w")
    tree.column("path", width=360, anchor="w")

    tree.tag_configure("has_notes", background="#ECFDF5", foreground="#065F46")
    tree.tag_configure("no_notes", foreground="#64748B")

    vsb = ttk.Scrollbar(tree_frame, orient="vertical", command=tree.yview)
    tree.configure(yscrollcommand=vsb.set)
    tree.pack(side="left", fill="both", expand=True)
    vsb.pack(side="right", fill="y")

    # 筆記內容預覽區
    tk.Label(body, text="📝 選取資料庫的筆記本預覽：", font=("Microsoft JhengHei", 10, "bold"), bg="#F8FAFC", fg="#1E293B").pack(anchor="w")
    preview_frame = tk.Frame(body, bg="#FFFFFF", relief="solid", bd=1)
    preview_frame.pack(fill="both", expand=False, pady=(4, 8))

    preview_sb = tk.Scrollbar(preview_frame)
    preview_sb.pack(side="right", fill="y")
    preview_text = tk.Text(preview_frame, height=8, font=("Microsoft JhengHei", 9), wrap="word", yscrollcommand=preview_sb.set, relief="flat", padx=8, pady=6)
    preview_text.pack(side="left", fill="both", expand=True)
    preview_sb.config(command=preview_text.yview)
    preview_text.insert("1.0", "掃描完成後，點選上方清單中的任一資料庫即可在此預覽裡面的筆記內容。")
    preview_text.config(state="disabled")

    tk.Label(body, textvariable=status_var, font=("Microsoft JhengHei", 9), fg="#334155", bg="#F8FAFC").pack(anchor="w")

    def set_preview(text: str):
        preview_text.config(state="normal")
        preview_text.delete("1.0", "end")
        preview_text.insert("1.0", text)
        preview_text.config(state="disabled")

    def on_select(_event=None):
        sel = tree.selection()
        if not sel:
            btn_import.config(state="disabled", bg="#94A3B8")
            return
        idx = int(sel[0])
        item = results_store[idx]
        if item["note_count"] > 0:
            lines = [f"檔案：{item['path']}", f"共找到 {item['note_count']} 則筆記（{item['sources']}）", "=" * 60]
            for nid, content in item["notes"].items():
                lines.append(f"【{nid}】")
                lines.append(content.strip())
                lines.append("-" * 40)
            set_preview("\n".join(lines))
            btn_import.config(state="normal", bg="#10B981", text=f"📥 匯入這 {item['note_count']} 則筆記到新版資料庫")
        else:
            set_preview(f"檔案：{item['path']}\n\n此資料庫內沒有找到任何筆記本資料。")
            btn_import.config(state="disabled", bg="#94A3B8", text="📥 匯入選取的筆記本到新版資料庫")

    tree.bind("<<TreeviewSelect>>", on_select)

    def start_scan():
        target = Path(dir_var.get().strip())
        if not target.exists() or not target.is_dir():
            messagebox.showerror("路徑無效", f"找不到資料夾：\n{target}", parent=root)
            return

        btn_scan.config(state="disabled", text="掃描中…")
        btn_import.config(state="disabled", bg="#94A3B8")
        for row_id in tree.get_children():
            tree.delete(row_id)
        results_store.clear()
        status_var.set(f"正在掃描 {target} 底下的所有資料庫…")
        set_preview("正在掃描中，請稍候…")

        def worker():
            found = scan_directory(target, progress_cb=lambda m: root.after(0, lambda msg=m: status_var.set(msg)))

            def finish():
                btn_scan.config(state="normal", text="🔍 開始掃描")
                results_store.extend(found)
                with_notes = 0
                for idx, r in enumerate(found):
                    tag = "has_notes" if r["note_count"] > 0 else "no_notes"
                    if r["note_count"] > 0:
                        with_notes += 1
                    tree.insert(
                        "",
                        "end",
                        iid=str(idx),
                        values=(
                            f"{r['note_count']} 則" if r["note_count"] > 0 else "0",
                            f"{r['completed_count']} 題" if r["completed_count"] > 0 else "-",
                            r["mtime_str"],
                            r["sources"],
                            str(r["path"]),
                        ),
                        tags=(tag,),
                    )
                status_var.set(f"掃描完成：共找到 {len(found)} 個資料庫，其中 {with_notes} 個含有筆記本資料（已自動置頂以綠色標示）。")
                if found and found[0]["note_count"] > 0:
                    tree.selection_set("0")
                    on_select()
                else:
                    set_preview("在此資料夾下沒有找到含有筆記本的資料庫檔案。\n請改選其他上層資料夾（例如整個磁碟或桌面／下載）再掃描一次。")

            root.after(0, finish)

        threading.Thread(target=worker, daemon=True).start()

    def do_import():
        sel = tree.selection()
        if not sel:
            return
        item = results_store[int(sel[0])]
        if item["note_count"] <= 0:
            return
        if not messagebox.askyesno(
            "確認匯入筆記本",
            f"確定要將以下資料庫的 {item['note_count']} 則筆記匯入到目前新版資料庫嗎？\n\n來源：{item['path']}\n目標：{CURRENT_DATA_DIR}\n\n※ 匯入前會自動備份現有資料庫，不會遺失既有進度。",
            parent=root,
        ):
            return
        try:
            cnt, uid_cnt = import_notes_into_current_db(item["notes"])
            messagebox.showinfo(
                "匯入完成",
                f"🎉 已成功將 {cnt} 則筆記匯入到新版資料庫！\n"
                f"（已同步寫入本機共享資料庫與 {uid_cnt} 個已登入帳號紀錄）\n\n"
                "請回到瀏覽器按 Ctrl + F5 重新整理，即可看到所有筆記本資料！",
                parent=root,
            )
            status_var.set(f"✅ 已成功匯入 {cnt} 則筆記至 {CURRENT_DATA_DIR}")
        except Exception as exc:
            messagebox.showerror("匯入失敗", f"匯入過程發生錯誤：\n{exc}", parent=root)

    btn_scan = tk.Button(
        ctrl,
        text="🔍 開始掃描",
        font=("Microsoft JhengHei", 9, "bold"),
        bg="#2563EB",
        fg="white",
        relief="flat",
        padx=12,
        command=start_scan,
    )
    btn_scan.pack(side="left")

    tk.Button(bottom, text="關閉", font=("Microsoft JhengHei", 10), width=8, command=root.destroy).pack(side="left")
    btn_import = tk.Button(
        bottom,
        text="📥 匯入選取的筆記本到新版資料庫",
        font=("Microsoft JhengHei", 10, "bold"),
        bg="#94A3B8",
        fg="white",
        relief="flat",
        padx=14,
        pady=4,
        state="disabled",
        command=do_import,
    )
    btn_import.pack(side="right")

    root.mainloop()


if __name__ == "__main__":
    run_gui()
