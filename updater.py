from __future__ import annotations
import argparse
import json
import os
import shutil
import socket
import subprocess
import sys
import threading
import time
import urllib.request
import zipfile
import webbrowser
from datetime import datetime
from pathlib import Path
import tkinter as tk
from tkinter import filedialog, messagebox, ttk

SERVER_PORT = 8000
SERVER_URL = f"http://127.0.0.1:{SERVER_PORT}/"
BROWSER_URL = f"http://localhost:{SERVER_PORT}/"
USER_AGENT = "APCS-Updater-Agent/1.0"

EXCLUDE_COPY_EXTS = {'.zip', '.pyc', '.pyo', '.pyd', '.log', '.tmp'}
EXCLUDE_COPY_DIRS = {'__pycache__', '.git', 'backup', 'runtime'}


def parse_args():
    parser = argparse.ArgumentParser(description="APCS 系統更新程式 (支援 GitHub 線上更新與 USB/本地更新)")
    parser.add_argument("--source", default="", help="更新包來源資料夾 (USB 或本機資料夾)")
    parser.add_argument("--github", action="store_true", help="直接啟動 GitHub 線上檢查更新模式")
    parser.add_argument("--app-root", default=str(Path(__file__).resolve().parent), help="APCS 程式根目錄")
    parser.add_argument("--cli", action="store_true", help="以命令列無頭模式執行，不開啟 GUI")
    return parser.parse_args()


def get_default_github_config(app_root: Path) -> tuple[str, str]:
    ver_file = app_root / "version.json"
    repo = "andyc1ai99-hub/apcs-practice"
    branch = "main"
    if ver_file.exists():
        try:
            data = json.loads(ver_file.read_text(encoding="utf-8"))
            repo = data.get("github_repo", repo)
            branch = data.get("github_branch", branch)
        except Exception:
            pass
    return repo, branch


def read_manifest(source: Path) -> dict:
    version_file = source / "version.json"
    if not version_file.exists():
        raise RuntimeError("選取的資料夾缺少 version.json，不是合法的 APCS 更新資料夾。")
    try:
        data = json.loads(version_file.read_text(encoding="utf-8"))
    except Exception as exc:
        raise RuntimeError(f"version.json 讀取失敗：{exc}") from exc

    if data.get("product") != "APCS 學習小幫手":
        raise RuntimeError("這不是 APCS 學習小幫手的更新包。")

    version = str(data.get("version", "")).strip()
    if not version:
        raise RuntimeError("更新包的 version.json 缺少版本號。")

    update_config = data.get("update") or {}
    return {
        "version": version,
        "release_notes": str(data.get("release_notes", "")).strip(),
        "root_files": [str(x) for x in (update_config.get("root_files") or ["main.py", "requirements.txt", "updater.py", "launcher.py", "fetch_zerojudge.py"])],
        "directories": [str(x) for x in (update_config.get("directories") or ["static", "data", "migrations", "tools"])],
    }


def version_tuple(value: str):
    parts = []
    for part in value.strip().split("."):
        digits = ""
        for char in part:
            if char.isdigit():
                digits += char
            else:
                break
        parts.append(int(digits or "0"))
    while len(parts) < 3:
        parts.append(0)
    return tuple(parts[:3])


def read_current_version(app_root: Path) -> str:
    ver_file = app_root / "version.json"
    if ver_file.exists():
        try:
            return str(json.loads(ver_file.read_text(encoding="utf-8")).get("version", "0.0.0"))
        except Exception:
            pass
    return "0.0.0"


def fetch_github_version_info(repo: str, branch: str = "main") -> dict:
    """從 GitHub 遠端查詢最新 version.json"""
    raw_url = f"https://raw.githubusercontent.com/{repo}/{branch}/version.json"
    req = urllib.request.Request(raw_url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            content = response.read().decode("utf-8")
            data = json.loads(content)
            return {
                "version": str(data.get("version", "")).strip(),
                "release_notes": str(data.get("release_notes", "")).strip(),
                "repo": repo,
                "branch": branch,
                "download_url": f"https://github.com/{repo}/archive/refs/heads/{branch}.zip",
            }
    except Exception as exc:
        raise RuntimeError(f"無法連線至 GitHub 取得版本資訊 ({repo})：\n{exc}") from exc


def safe_copy_file(src: Path, dst: Path):
    if src.suffix.lower() in EXCLUDE_COPY_EXTS:
        return
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)


def safe_copy_tree(src_dir: Path, dst_dir: Path, preserve_existing_db=False):
    dst_dir.mkdir(parents=True, exist_ok=True)
    for root, dirs, files in os.walk(src_dir):
        dirs[:] = [d for d in dirs if d not in EXCLUDE_COPY_DIRS]
        rel_root = os.path.relpath(root, src_dir)
        target_root = dst_dir if rel_root == "." else (dst_dir / rel_root)
        target_root.mkdir(parents=True, exist_ok=True)

        for f in files:
            src_file = Path(root) / f
            ext = src_file.suffix.lower()
            if ext in EXCLUDE_COPY_EXTS:
                continue

            target_file = target_root / f
            # 若為學生資料庫檔案且已有現存資料，絕不覆蓋 (保護學生進度)
            if preserve_existing_db and ext == ".db" and target_file.exists():
                continue

            try:
                shutil.copy2(src_file, target_file)
            except Exception as e:
                print(f"⚠️ 複製檔案提示 ({target_file.name}): {e}")


def stop_apcs_server(app_root: Path):
    """終止 APCS 伺服器進程並確保 8000 端口釋放"""
    pid_file = app_root / "runtime" / "server.pid"
    if pid_file.exists():
        try:
            pid_str = pid_file.read_text(encoding="utf-8").strip()
            if pid_str.isdigit():
                subprocess.run(["taskkill", "/PID", pid_str, "/T", "/F"], capture_output=True)
        except Exception:
            pass

    try:
        res = subprocess.run(["netstat", "-ano"], capture_output=True, text=True, errors="ignore")
        for line in res.stdout.splitlines():
            if f":{SERVER_PORT}" in line and ("LISTENING" in line or "ESTABLISHED" in line):
                parts = line.strip().split()
                if len(parts) >= 5:
                    target_pid = parts[-1]
                    if target_pid.isdigit() and int(target_pid) > 0:
                        subprocess.run(["taskkill", "/PID", target_pid, "/T", "/F"], capture_output=True)
    except Exception:
        pass

    deadline = time.time() + 3.0
    while time.time() < deadline:
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                s.settimeout(0.3)
                if s.connect_ex(("127.0.0.1", SERVER_PORT)) != 0:
                    break
        except Exception:
            break
        time.sleep(0.3)


def backup_current(app_root: Path) -> Path:
    """安全備份目前學生資料與重要程式"""
    backup_root = app_root / "backup" / datetime.now().strftime("%Y%m%d_%H%M%S")
    backup_root.mkdir(parents=True, exist_ok=True)

    data_dir = app_root / "data"
    if data_dir.exists():
        safe_copy_tree(data_dir, backup_root / "data")

    for name in ("version.json", "main.py", "requirements.txt", "updater.py", "launcher.py", "fetch_zerojudge.py"):
        src = app_root / name
        if src.exists():
            safe_copy_file(src, backup_root / name)

    static_dir = app_root / "static"
    if static_dir.exists():
        safe_copy_tree(static_dir, backup_root / "static")

    mig_dir = app_root / "migrations"
    if mig_dir.exists():
        safe_copy_tree(mig_dir, backup_root / "migrations")

    tools_dir = app_root / "tools"
    if tools_dir.exists():
        safe_copy_tree(tools_dir, backup_root / "tools")

    return backup_root


def restore_backup(app_root: Path, backup_root: Path):
    if not backup_root.exists():
        return
    for item in backup_root.iterdir():
        dest = app_root / item.name
        if item.is_file():
            safe_copy_file(item, dest)
        elif item.is_dir():
            safe_copy_tree(item, dest)


def launch_server(app_root: Path) -> bool:
    runtime = app_root / "runtime"
    runtime.mkdir(parents=True, exist_ok=True)
    log_file = open(runtime / "server.log", "a", encoding="utf-8")
    creationflags = getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0) | getattr(subprocess, "CREATE_NO_WINDOW", 0)

    python_bin = sys.executable
    if "pythonw" in Path(python_bin).name.lower():
        alt = Path(python_bin).with_name("python.exe")
        if alt.exists():
            python_bin = str(alt)

    process = subprocess.Popen(
        [python_bin, "-m", "uvicorn", "main:app", "--host", "127.0.0.1", "--port", str(SERVER_PORT)],
        cwd=str(app_root),
        stdout=log_file,
        stderr=subprocess.STDOUT,
        creationflags=creationflags,
    )
    (runtime / "server.pid").write_text(str(process.pid), encoding="utf-8")

    deadline = time.time() + 8.0
    while time.time() < deadline:
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
                s.settimeout(0.5)
                if s.connect_ex(("127.0.0.1", SERVER_PORT)) == 0:
                    return True
        except Exception:
            pass
        time.sleep(0.3)
    return False


def run_migrations(app_root: Path):
    migrate_script = app_root / "migrations" / "migrate.py"
    if not migrate_script.exists():
        return
    res = subprocess.run(
        [sys.executable, str(migrate_script), "--app-root", str(app_root)],
        cwd=str(app_root),
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=15,
    )
    if res.returncode != 0:
        err_msg = (res.stdout + "\n" + res.stderr).strip()
        raise RuntimeError(f"資料庫結構遷移失敗：\n{err_msg[-1000:]}")


def execute_update_pipeline(source: Path, app_root: Path, progress_cb=None):
    """核心更新流程：驗證 -> 關閉服務 -> 備份 -> 覆蓋更新 (保護 DB) -> 遷移 -> 重啟"""
    def log(msg, percent):
        if progress_cb:
            progress_cb(msg, percent)
        else:
            print(f"[{percent}%] {msg}")

    log("正在驗證更新包完整性…", 10)
    manifest = read_manifest(source)
    curr_ver = read_current_version(app_root)
    new_ver = manifest["version"]

    if version_tuple(new_ver) <= version_tuple(curr_ver):
        raise RuntimeError(f"目前版本為 {curr_ver}，更新包版本為 {new_ver}。\n無需更新或版本號未高於現行版本。")

    if source.resolve() == app_root.resolve():
        raise RuntimeError("更新來源不能是目前 APCS 專案目錄本身。")

    log("正在停止現行 APCS 服務並釋放端口…", 25)
    stop_apcs_server(app_root)

    log("正在安全備份學生資料庫與既有程式…", 40)
    backup_root = backup_current(app_root)

    log("正在套用最新版本程式與題庫…", 65)
    try:
        # 更新根目錄關鍵檔案
        for fn in manifest["root_files"]:
            src_file = source / fn
            if src_file.is_file():
                safe_copy_file(src_file, app_root / fn)

        # 更新靜態目錄
        if (source / "static").is_dir():
            safe_copy_tree(source / "static", app_root / "static")

        # 智慧更新題庫 (保留學生 users.db, apcs.db)
        if (source / "data").is_dir():
            safe_copy_tree(source / "data", app_root / "data", preserve_existing_db=True)

        # 更新 migrations
        if (source / "migrations").is_dir():
            safe_copy_tree(source / "migrations", app_root / "migrations")

        # 更新 tools
        if (source / "tools").is_dir():
            safe_copy_tree(source / "tools", app_root / "tools")

        # 更新 version.json
        safe_copy_file(source / "version.json", app_root / "version.json")

        log("正在檢查資料庫結構與版本遷移…", 85)
        run_migrations(app_root)

    except Exception as exc:
        log("更新過程中發生錯誤，正在還原備份…", 88)
        restore_backup(app_root, backup_root)
        launch_server(app_root)
        raise RuntimeError(f"更新失敗並已安全還原：{exc}") from exc

    log("正在重新啟動 APCS 學習小幫手…", 95)
    started = launch_server(app_root)

    log("🎉 更新完成！", 100)
    return curr_ver, new_ver, started


def download_and_extract_github_package(download_url: str, app_root: Path, progress_cb=None) -> Path:
    """下載 GitHub 更新壓縮檔並解壓縮至暫存目錄，回傳有效更新來源目錄"""
    def log(msg, percent):
        if progress_cb:
            progress_cb(msg, percent)
        else:
            print(f"[{percent}%] {msg}")

    temp_dir = app_root / "runtime" / "update_download"
    if temp_dir.exists():
        shutil.rmtree(temp_dir, ignore_errors=True)
    temp_dir.mkdir(parents=True, exist_ok=True)

    zip_path = temp_dir / "github_update.zip"
    log("正在連線至 GitHub 下載更新包…", 15)

    req = urllib.request.Request(download_url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp, open(zip_path, "wb") as out_file:
        total_size = resp.headers.get("Content-Length")
        total_bytes = int(total_size) if total_size and total_size.isdigit() else 0
        downloaded = 0
        block_size = 65536

        while True:
            chunk = resp.read(block_size)
            if not chunk:
                break
            out_file.write(chunk)
            downloaded += len(chunk)
            if total_bytes > 0:
                pct = int(15 + (downloaded / total_bytes) * 35)
                mb_down = downloaded / (1024 * 1024)
                mb_total = total_bytes / (1024 * 1024)
                log(f"正在下載更新包... {mb_down:.1f}MB / {mb_total:.1f}MB", min(pct, 50))
            else:
                mb_down = downloaded / (1024 * 1024)
                log(f"正在下載更新包... {mb_down:.1f}MB", 35)

    log("正在解壓縮更新包…", 52)
    extract_dir = temp_dir / "extracted"
    with zipfile.ZipFile(zip_path, "r") as zf:
        zf.extractall(extract_dir)

    # 尋找含有 version.json 的更新來源資料夾
    if (extract_dir / "version.json").exists():
        return extract_dir

    for item in extract_dir.iterdir():
        if item.is_dir() and (item / "version.json").exists():
            return item

    raise RuntimeError("解壓後的 GitHub 更新包中未找到 version.json。")


def run_gui(initial_source: Path | None, app_root: Path, check_github_on_open: bool = False):
    root = tk.Tk()
    root.title("🔄 APCS 系統更新小幫手")
    root.geometry("760x540")
    root.minsize(680, 480)
    root.configure(bg="#F8FAFC")

    # 頂部藍色導航條
    header_frame = tk.Frame(root, bg="#2563EB", padx=20, pady=16)
    header_frame.pack(fill="x", side="top")
    tk.Label(header_frame, text="🚀 APCS 學習小幫手 系統更新", font=("Microsoft JhengHei", 18, "bold"), fg="white", bg="#2563EB").pack(anchor="w")
    tk.Label(header_frame, text="支援 GitHub 線上一鍵更新 ＆ USB 隨身碟更新 ｜ 完整保護學生作答進度", font=("Microsoft JhengHei", 9), fg="#DBEAFE", bg="#2563EB").pack(anchor="w", pady=(2, 0))

    # 底部按鈕區必須先於 expand=True 的 body_frame pack，確保任何視窗大小與 DPI 下按鈕永遠可見
    bottom_frame = tk.Frame(root, bg="#F1F5F9", padx=20, pady=12)
    bottom_frame.pack(fill="x", side="bottom")

    btn_cancel = tk.Button(bottom_frame, text="關閉", font=("Microsoft JhengHei", 10), width=8, command=root.destroy)
    btn_cancel.pack(side="left")

    body_frame = tk.Frame(root, bg="#F8FAFC", padx=24, pady=16)
    body_frame.pack(fill="both", expand=True)

    status_var = tk.StringVar(value="請點擊下方按鈕檢查線上更新或選擇更新資料夾")
    progress_var = tk.DoubleVar(value=0)
    curr_ver = read_current_version(app_root)
    repo, branch = get_default_github_config(app_root)

    # 狀態資訊列
    ver_frame = tk.Frame(body_frame, bg="#FFFFFF", relief="solid", bd=1, padx=16, pady=12)
    ver_frame.pack(fill="x", pady=(0, 10))

    ver_sub = tk.Frame(ver_frame, bg="#FFFFFF")
    ver_sub.pack(fill="x")
    tk.Label(ver_sub, text=f"目前電腦版本： v{curr_ver}", font=("Microsoft JhengHei", 10), fg="#475569", bg="#FFFFFF").pack(side="left")
    target_ver_label = tk.Label(ver_sub, text="➔  雲端最新版本： 尚未檢查", font=("Microsoft JhengHei", 10, "bold"), fg="#64748B", bg="#FFFFFF")
    target_ver_label.pack(side="left", padx=16)

    # 更新內容文字框（明確限制 height 避免預設 24 行撐爆視窗）
    tk.Label(body_frame, text="📋 更新內容亮點：", font=("Microsoft JhengHei", 10, "bold"), fg="#1E293B", bg="#F8FAFC").pack(anchor="w")
    notes_frame = tk.Frame(body_frame, bg="#FFFFFF", relief="solid", bd=1)
    notes_frame.pack(fill="both", expand=True, pady=(4, 10))

    scrollbar = tk.Scrollbar(notes_frame)
    scrollbar.pack(side="right", fill="y")
    notes_text = tk.Text(notes_frame, height=8, font=("Microsoft JhengHei", 9), wrap="word", yscrollcommand=scrollbar.set, bg="#FFFFFF", relief="flat", padx=10, pady=8)
    notes_text.pack(side="left", fill="both", expand=True)
    scrollbar.config(command=notes_text.yview)
    notes_text.insert("1.0", f"點擊「🌐 線上檢查 GitHub 更新」以自動連線 {repo} 比較最新版本。\n若無網際網路，亦可點擊「📁 選擇隨身碟/資料夾」進行離線升級。")
    notes_text.config(state="disabled")

    # 進度條與狀態顯示
    progress_bar = ttk.Progressbar(body_frame, variable=progress_var, maximum=100)
    progress_bar.pack(fill="x", pady=(0, 6))

    status_label = tk.Label(body_frame, textvariable=status_var, font=("Microsoft JhengHei", 9), fg="#334155", bg="#F8FAFC")
    status_label.pack(anchor="w")

    current_update_source = {"type": None, "source_path": None, "download_url": None, "new_version": None}

    def set_notes(text: str):
        notes_text.config(state="normal")
        notes_text.delete("1.0", "end")
        notes_text.insert("1.0", text)
        notes_text.config(state="disabled")

    def perform_update():
        btn_update.config(state="disabled", text="正在更新中…")
        btn_check_github.config(state="disabled")
        btn_choose_folder.config(state="disabled")
        btn_cancel.config(state="disabled")

        def bg_task():
            def progress_cb(msg, pct):
                root.after(0, lambda: [status_var.set(msg), progress_var.set(pct)])

            try:
                update_type = current_update_source["type"]
                if update_type == "github":
                    # 下載並解壓 GitHub 更新包
                    source_dir = download_and_extract_github_package(current_update_source["download_url"], app_root, progress_cb=progress_cb)
                else:
                    source_dir = Path(current_update_source["source_path"])

                c_ver, n_ver, ok = execute_update_pipeline(source_dir, app_root, progress_cb=progress_cb)
                time.sleep(0.5)

                def on_done():
                    messagebox.showinfo("更新成功", f"🎉 APCS 學習小幫手 已成功更新至 v{n_ver}！\n\n系統已自動重啟服務並開啟瀏覽器。")
                    webbrowser.open(BROWSER_URL)
                    root.destroy()

                root.after(0, on_done)
            except Exception as exc:
                def on_err():
                    messagebox.showerror("更新發生錯誤", str(exc))
                    status_var.set(f"更新中斷：{exc}")
                    btn_update.config(state="normal", text="重試更新")
                    btn_check_github.config(state="normal")
                    btn_choose_folder.config(state="normal")
                    btn_cancel.config(state="normal")

                root.after(0, on_err)

        threading.Thread(target=bg_task, daemon=True).start()

    btn_update = tk.Button(
        bottom_frame,
        text="🚀 立即更新",
        font=("Microsoft JhengHei", 10, "bold"),
        bg="#94A3B8",
        fg="white",
        relief="flat",
        padx=14,
        pady=4,
        state="disabled",
        command=perform_update
    )
    btn_update.pack(side="right")

    def check_github_action():
        status_var.set("正在連線 GitHub 查詢最新版本…")
        progress_var.set(20)
        btn_check_github.config(state="disabled")

        def task():
            try:
                info = fetch_github_version_info(repo, branch)
                new_ver = info["version"]
                notes = info["release_notes"] or "無額外更新說明。"
                is_newer = version_tuple(new_ver) > version_tuple(curr_ver)

                def update_ui():
                    progress_var.set(100 if not is_newer else 50)
                    btn_check_github.config(state="normal")
                    if is_newer:
                        target_ver_label.config(text=f"➔  GitHub 最新版： v{new_ver}", fg="#10B981")
                        set_notes(f"【GitHub 最新版本 v{new_ver}】\n\n{notes}")
                        status_var.set(f"發現新版本 v{new_ver}！請點擊右下角「🚀 立即更新」。")
                        current_update_source.update({
                            "type": "github",
                            "download_url": info["download_url"],
                            "new_version": new_ver,
                        })
                        btn_update.config(state="normal", bg="#10B981", text=f"🚀 從 GitHub 更新至 v{new_ver}")
                    else:
                        target_ver_label.config(text=f"➔  GitHub 最新版： v{new_ver} (已是最新)", fg="#64748B")
                        set_notes(f"目前電腦版本 (v{curr_ver}) 已是最新版！\n\n{notes}")
                        status_var.set(f"您的 APCS 學習小幫手已是最新版本 (v{curr_ver})，無需更新。")
                        btn_update.config(state="disabled", bg="#94A3B8", text="已是最新版")

                root.after(0, update_ui)
            except Exception as exc:
                def err_ui():
                    progress_var.set(0)
                    btn_check_github.config(state="normal")
                    status_var.set("連線 GitHub 失敗。")
                    target_ver_label.config(text="➔  連線失敗", fg="#EF4444")
                    set_notes(f"無法檢查 GitHub 更新：\n{exc}\n\n提示：若無網際網路或倉庫為私有，您亦可使用隨身碟更新。")
                root.after(0, err_ui)

        threading.Thread(target=task, daemon=True).start()

    def choose_folder_action():
        folder = filedialog.askdirectory(title="請選擇 USB 隨身碟或本機更新資料夾", mustexist=True)
        if not folder:
            return
        try:
            folder_path = Path(folder)
            manifest = read_manifest(folder_path)
            new_ver = manifest["version"]
            notes = manifest.get("release_notes") or "無額外更新說明。"
            is_newer = version_tuple(new_ver) > version_tuple(curr_ver)

            if is_newer:
                target_ver_label.config(text=f"➔  隨身碟更新版： v{new_ver}", fg="#10B981")
                set_notes(f"【隨身碟更新版本 v{new_ver}】\n\n{notes}")
                status_var.set(f"已讀取隨身碟更新包 v{new_ver}！請點擊右下角「🚀 立即更新」。")
                current_update_source.update({
                    "type": "local",
                    "source_path": str(folder_path),
                    "new_version": new_ver,
                })
                btn_update.config(state="normal", bg="#2563EB", text=f"🚀 從隨身碟更新至 v{new_ver}")
            else:
                target_ver_label.config(text=f"➔  隨身碟版本： v{new_ver}", fg="#64748B")
                set_notes(f"選取的更新包版本為 v{new_ver}，目前電腦已是 v{curr_ver}。\n無需更新。")
                status_var.set("選取的更新包未高於目前版本。")
                btn_update.config(state="disabled", bg="#94A3B8", text="無新版本")
        except Exception as exc:
            messagebox.showerror("更新包無效", str(exc))

    btn_choose_folder = tk.Button(
        bottom_frame,
        text="📁 隨身碟/本機更新",
        font=("Microsoft JhengHei", 9),
        command=choose_folder_action
    )
    btn_choose_folder.pack(side="right", padx=(0, 8))

    btn_check_github = tk.Button(
        bottom_frame,
        text="🌐 線上檢查 GitHub 更新",
        font=("Microsoft JhengHei", 9, "bold"),
        bg="#2563EB",
        fg="white",
        relief="flat",
        padx=10,
        command=check_github_action
    )
    btn_check_github.pack(side="right", padx=(0, 8))

    if initial_source and initial_source.exists():
        try:
            manifest = read_manifest(initial_source)
            new_ver = manifest["version"]
            notes = manifest.get("release_notes") or "無額外說明。"
            is_newer = version_tuple(new_ver) > version_tuple(curr_ver)
            if is_newer:
                target_ver_label.config(text=f"➔  更新包版本： v{new_ver}", fg="#10B981")
                set_notes(f"【更新版本 v{new_ver}】\n\n{notes}")
                status_var.set(f"已指定更新包 v{new_ver}。請點擊「🚀 立即更新」。")
                current_update_source.update({
                    "type": "local",
                    "source_path": str(initial_source),
                    "new_version": new_ver,
                })
                btn_update.config(state="normal", bg="#2563EB", text=f"🚀 更新至 v{new_ver}")
        except Exception as exc:
            set_notes(f"讀取指定來源失敗：{exc}")
    elif check_github_on_open:
        root.after(300, check_github_action)

    root.mainloop()


def main():
    args = parse_args()
    app_root = Path(args.app_root).resolve()
    source = Path(args.source).resolve() if args.source else None

    if args.cli:
        if not source:
            print("❌ CLI 模式必須指定 --source <path>")
            sys.exit(1)
        print("=== APCS 命令列更新器 ===")
        print(f"來源：{source}")
        print(f"目標：{app_root}")
        c, n, ok = execute_update_pipeline(source, app_root)
        print(f"✅ 更新成功：v{c} -> v{n} (服務就緒: {ok})")
    else:
        run_gui(source, app_root, check_github_on_open=args.github)


if __name__ == "__main__":
    main()
