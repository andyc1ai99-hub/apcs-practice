from __future__ import annotations
import json
import os
import subprocess
import sys
import time
import urllib.request
import webbrowser
from pathlib import Path
import tkinter as tk
from tkinter import messagebox, simpledialog

APP_ROOT = Path(__file__).resolve().parent
VERSION_FILE = APP_ROOT / "version.json"
ENV_FILE = APP_ROOT / ".env"
UPDATER_FILE = APP_ROOT / "updater.py"
RUNTIME_DIR = APP_ROOT / "runtime"
SERVER_PID_FILE = RUNTIME_DIR / "server.pid"
SERVER_URL = "http://127.0.0.1:8000/"
BROWSER_URL = "http://localhost:8000/"
SERVER_PORT = 8000


def unblock_app_files() -> None:
    """在 Windows 上自動移除專案檔案的 Zone.Identifier（來自網際網路標記），避免 .bat 被智慧型應用程式控制封鎖"""
    if sys.platform != "win32":
        return
    try:
        for item in APP_ROOT.rglob("*"):
            if not item.is_file():
                continue
            try:
                os.remove(f"{item}:Zone.Identifier")
            except OSError:
                pass
    except Exception:
        pass


def read_version() -> str:
    try:
        data = json.loads(VERSION_FILE.read_text(encoding="utf-8"))
        return str(data.get("version", "0.0.0"))
    except Exception:
        return "0.0.0"


def read_google_client_id() -> str:
    if not ENV_FILE.exists():
        return ""
    try:
        for line in ENV_FILE.read_text(encoding="utf-8", errors="ignore").splitlines():
            stripped = line.strip()
            if not stripped or stripped.startswith("#") or "=" not in stripped:
                continue
            key, val = stripped.split("=", 1)
            if key.strip() == "GOOGLE_CLIENT_ID":
                return val.strip().strip('"').strip("'")
    except Exception:
        pass
    return ""


def save_google_client_id(client_id: str) -> None:
    lines: list[str] = []
    if ENV_FILE.exists():
        lines = ENV_FILE.read_text(encoding="utf-8", errors="ignore").splitlines()
    updated = False
    new_lines: list[str] = []
    for line in lines:
        stripped = line.strip()
        if stripped and not stripped.startswith("#") and "=" in stripped:
            key, _ = stripped.split("=", 1)
            if key.strip() == "GOOGLE_CLIENT_ID":
                new_lines.append(f"GOOGLE_CLIENT_ID={client_id}")
                updated = True
                continue
        new_lines.append(line)
    if not updated:
        if new_lines and new_lines[-1].strip():
            new_lines.append("")
        new_lines.append("# Google OAuth 2.0 Client ID")
        new_lines.append(f"GOOGLE_CLIENT_ID={client_id}")
    ENV_FILE.write_text("\n".join(new_lines) + "\n", encoding="utf-8")


def stop_server() -> None:
    if SERVER_PID_FILE.exists():
        try:
            pid_str = SERVER_PID_FILE.read_text(encoding="utf-8").strip()
            if pid_str.isdigit():
                if sys.platform == "win32":
                    subprocess.run(["taskkill", "/PID", pid_str, "/T", "/F"], capture_output=True)
                else:
                    subprocess.run(["kill", "-TERM", pid_str], capture_output=True)
        except Exception:
            pass
    # 也清除可能由舊版資料夾（如 1.3.0）在背景佔用 8000 埠的殘留進程
    if sys.platform == "win32":
        try:
            res = subprocess.run(["netstat", "-ano"], capture_output=True, text=True, errors="ignore")
            for line in res.stdout.splitlines():
                if f":{SERVER_PORT}" in line and "LISTENING" in line:
                    parts = line.strip().split()
                    if len(parts) >= 5 and parts[-1].isdigit() and int(parts[-1]) > 0:
                        subprocess.run(["taskkill", "/PID", parts[-1], "/T", "/F"], capture_output=True)
        except Exception:
            pass
    deadline = time.time() + 3.0
    while time.time() < deadline and is_server_ready():
        time.sleep(0.2)


def is_server_ready() -> bool:
    try:
        with urllib.request.urlopen(SERVER_URL, timeout=1.2):
            return True
    except Exception:
        return False


def is_current_server_running() -> bool:
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{SERVER_PORT}/api/auth/config", timeout=1.2) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            running_root = data.get("app_root", "")
            if not running_root:
                return False
            return Path(running_root).resolve() == APP_ROOT.resolve()
    except Exception:
        return False


def start_server() -> bool:
    if is_server_ready():
        if is_current_server_running():
            return True
        # 偵測到 8000 埠被舊版（例如 1.3.0）佔用，自動關閉並改啟動目前版本
        stop_server()
    RUNTIME_DIR.mkdir(parents=True, exist_ok=True)
    log_path = RUNTIME_DIR / "server.log"
    try:
        log = open(log_path, "a", encoding="utf-8")
        creationflags = getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0) | getattr(subprocess, "CREATE_NO_WINDOW", 0)
        process = subprocess.Popen(
            [sys.executable, "-m", "uvicorn", "main:app", "--host", "127.0.0.1", "--port", str(SERVER_PORT)],
            cwd=str(APP_ROOT),
            stdout=log,
            stderr=subprocess.STDOUT,
            creationflags=creationflags,
        )
        SERVER_PID_FILE.write_text(str(process.pid), encoding="utf-8")
    except Exception as exc:
        messagebox.showerror("APCS 啟動失敗", f"無法啟動 APCS 服務：\n{exc}")
        return False

    deadline = time.time() + 15
    while time.time() < deadline:
        if is_server_ready():
            return True
        time.sleep(0.25)

    messagebox.showerror("APCS 啟動失敗", "APCS 服務在 15 秒內沒有成功啟動。\n\n請檢查 runtime/server.log。")
    return False


def open_app():
    if start_server():
        webbrowser.open(BROWSER_URL)


def configure_google_login():
    current = read_google_client_id()
    new_val = simpledialog.askstring(
        "設定 Google 登入 (GOOGLE_CLIENT_ID)",
        "請貼上 Google OAuth 2.0 用戶端 ID（結尾為 .apps.googleusercontent.com）：\n"
        "※ 儲存後會自動寫入專案根目錄的 .env 檔案",
        initialvalue=current,
        parent=root,
    )
    if new_val is None:
        return
    cleaned = new_val.strip()
    try:
        save_google_client_id(cleaned)
    except Exception as exc:
        messagebox.showerror("儲存失敗", f"無法寫入 .env 檔案：\n{exc}")
        return

    if is_server_ready():
        stop_server()
        if start_server():
            messagebox.showinfo("設定完成", "已儲存 GOOGLE_CLIENT_ID 並重新啟動 APCS 服務。\n請重新整理瀏覽器頁面即可使用 Google 登入。")
    else:
        messagebox.showinfo("設定完成", "已儲存 GOOGLE_CLIENT_ID 至 .env 檔案。\n請點擊「🚀 開啟 APCS 學習小幫手」啟動服務。")
    refresh_status(schedule_next=False)


def start_github_update():
    if not UPDATER_FILE.exists():
        messagebox.showerror("找不到更新程式", f"找不到：\n{UPDATER_FILE}")
        return
    try:
        subprocess.Popen(
            [sys.executable, str(UPDATER_FILE), "--github", "--app-root", str(APP_ROOT)],
            cwd=str(APP_ROOT),
        )
    except Exception as exc:
        messagebox.showerror("無法啟動更新器", str(exc))


def start_local_update():
    if not UPDATER_FILE.exists():
        messagebox.showerror("找不到更新程式", f"找不到：\n{UPDATER_FILE}")
        return
    try:
        subprocess.Popen(
            [sys.executable, str(UPDATER_FILE), "--app-root", str(APP_ROOT)],
            cwd=str(APP_ROOT),
        )
    except Exception as exc:
        messagebox.showerror("無法啟動更新器", str(exc))


def import_old_data():
    import_script = APP_ROOT / "tools" / "import_student_data.py"
    if import_script.exists():
        try:
            subprocess.Popen([sys.executable, str(import_script)], cwd=str(APP_ROOT))
        except Exception as exc:
            messagebox.showerror("無法啟動匯入程式", str(exc))
    else:
        messagebox.showerror("找不到匯入程式", f"找不到：\n{import_script}")


def stop_running_server_ui():
    if not is_server_ready():
        messagebox.showinfo(
            "目前沒有執行中的服務",
            "目前沒有偵測到正在執行的 APCS 伺服器（8000 埠目前為空閒狀態）。",
            parent=root,
        )
        refresh_status(schedule_next=False)
        return

    stop_server()
    if SERVER_PID_FILE.exists():
        try:
            SERVER_PID_FILE.unlink()
        except Exception:
            pass
    refresh_status(schedule_next=False)

    if is_server_ready():
        messagebox.showwarning(
            "無法完全關閉伺服器",
            "8000 埠仍有程序佔用，請嘗試以系統管理員身分執行或透過工作管理員結束 Python 進程。",
            parent=root,
        )
    else:
        messagebox.showinfo(
            "已關閉伺服器",
            "已成功關閉背景執行中的 APCS 伺服器／舊程式。\n現在可點擊「🚀 開啟 APCS 學習小幫手」啟動最新版。",
            parent=root,
        )


def check_existing_server_on_startup():
    if not is_server_ready():
        return
    ver = read_version()
    if is_current_server_running():
        msg = (
            f"偵測到 APCS 伺服器（v{ver}）目前已經在背景執行中。\n\n"
            "是否要先關閉已啟動的伺服器？"
        )
    else:
        msg = (
            "偵測到背景已有舊版（或其他資料夾）的 APCS 伺服器正在佔用 8000 埠！\n\n"
            f"是否要立即關閉已啟動的舊伺服器，改用目前版本（v{ver}）？"
        )

    if messagebox.askyesno("偵測到已啟動的伺服器", msg, parent=root):
        stop_running_server_ui()


def open_notes_scanner():
    scanner_script = APP_ROOT / "tools" / "scan_and_import_notes.py"
    if scanner_script.exists():
        try:
            subprocess.Popen([sys.executable, str(scanner_script)], cwd=str(APP_ROOT))
        except Exception as exc:
            messagebox.showerror("無法啟動掃描程式", str(exc))
    else:
        messagebox.showerror("找不到掃描程式", f"找不到：\n{scanner_script}")


def migrate_browser_data():
    if start_server():
        webbrowser.open(SERVER_URL)


def refresh_status(schedule_next: bool = True):
    version_var.set(f"目前版本：v{read_version()}")
    if is_server_ready():
        server_state = "執行中" if is_current_server_running() else "執行中（舊版／其他資料夾）"
    else:
        server_state = "尚未啟動"
    google_state = "已設定" if read_google_client_id() else "未設定 (.env)"
    server_var.set(f"服務狀態：{server_state}  ｜  Google 登入：{google_state}")
    if schedule_next:
        root.after(1500, refresh_status)


root = tk.Tk()
root.title("APCS 學習小幫手 Launcher")
root.geometry("540x410")
root.minsize(500, 390)
root.resizable(False, False)
root.configure(bg="#F9FAFB")

main = tk.Frame(root, padx=28, pady=18, bg="#F9FAFB")
main.pack(fill="both", expand=True)

tk.Label(main, text="🚀 APCS 學習小幫手", font=("Segoe UI", 22, "bold"), bg="#F9FAFB", fg="#111827").pack(pady=(2, 4))
version_var = tk.StringVar(value=f"目前版本：v{read_version()}")
tk.Label(main, textvariable=version_var, font=("Segoe UI", 11), bg="#F9FAFB", fg="#374151").pack()
server_var = tk.StringVar(value="服務狀態：檢查中…")
tk.Label(main, textvariable=server_var, font=("Segoe UI", 10), fg="#6B7280", bg="#F9FAFB").pack(pady=(2, 10))

# 簡易選單 / 進階選單 切換列（預設簡易選單）
mode_bar = tk.Frame(main, bg="#E5E7EB", padx=3, pady=3)
mode_bar.pack(fill="x", pady=(0, 12))

btn_mode_simple = tk.Button(
    mode_bar,
    text="簡易選單",
    font=("Segoe UI", 10, "bold"),
    relief="flat",
    bd=0,
    cursor="hand2",
    pady=4,
)
btn_mode_simple.pack(side="left", fill="x", expand=True, padx=(0, 2))

btn_mode_advanced = tk.Button(
    mode_bar,
    text="進階選單",
    font=("Segoe UI", 10),
    relief="flat",
    bd=0,
    cursor="hand2",
    pady=4,
)
btn_mode_advanced.pack(side="left", fill="x", expand=True, padx=(2, 0))

# 核心按鈕區（簡易與進階皆顯示）
basic_frame = tk.Frame(main, bg="#F9FAFB")
basic_frame.pack(fill="x")

# 1. 開啟 APCS
tk.Button(
    basic_frame,
    text="🚀 開啟 APCS 學習小幫手",
    command=open_app,
    font=("Segoe UI", 12, "bold"),
    bg="#2563EB",
    fg="white",
    relief="flat",
    height=2
).pack(fill="x", pady=(0, 8))

# 2. 關閉舊程式 / 停止目前伺服器
tk.Button(
    basic_frame,
    text="🛑 關閉舊程式 / 停止已啟動的伺服器",
    command=stop_running_server_ui,
    font=("Segoe UI", 10, "bold"),
    bg="#FEE2E2",
    fg="#991B1B",
    relief="solid",
    bd=1,
    height=1
).pack(fill="x", pady=(0, 6))

# 3. GitHub 線上檢查更新
tk.Button(
    basic_frame,
    text="🌐 線上檢查更新 (GitHub 雲端一鍵下載)",
    command=start_github_update,
    font=("Segoe UI", 11, "bold"),
    bg="#10B981",
    fg="white",
    relief="flat",
    height=1
).pack(fill="x", pady=(0, 6))

# 進階按鈕區（預設收合）
advanced_frame = tk.Frame(main, bg="#F9FAFB")

tk.Label(
    advanced_frame,
    text="── 進階工具與資料管理 ──",
    font=("Segoe UI", 9),
    fg="#6B7280",
    bg="#F9FAFB"
).pack(pady=(6, 6))

# 4. 設定 Google 登入 (.env)
tk.Button(
    advanced_frame,
    text="⚙️ 設定 Google 登入 (GOOGLE_CLIENT_ID)",
    command=configure_google_login,
    font=("Segoe UI", 10),
    bg="#F3F4F6",
    fg="#1F2937",
    relief="solid",
    bd=1,
    height=1
).pack(fill="x", pady=(0, 6))

# 5. 搬移舊版瀏覽器作答紀錄 (127.0.0.1 -> localhost)
tk.Button(
    advanced_frame,
    text="🔄 搬移舊版瀏覽器作答紀錄 (127.0.0.1 → localhost)",
    command=migrate_browser_data,
    font=("Segoe UI", 10),
    bg="#FEF3C7",
    fg="#92400E",
    relief="solid",
    bd=1,
    height=1
).pack(fill="x", pady=(0, 6))

# 6. 掃描各版本資料庫並匯入筆記本
tk.Button(
    advanced_frame,
    text="🔍 掃描各版本資料庫並匯入筆記本",
    command=open_notes_scanner,
    font=("Segoe UI", 10),
    bg="#EFF6FF",
    fg="#1D4ED8",
    relief="solid",
    bd=1,
    height=1
).pack(fill="x", pady=(0, 6))

# 7. 隨身碟更新 (USB)
tk.Button(
    advanced_frame,
    text="📁 隨身碟/離線更新 (USB 資料夾)",
    command=start_local_update,
    font=("Segoe UI", 10),
    bg="#F3F4F6",
    fg="#1F2937",
    relief="solid",
    bd=1,
    height=1
).pack(fill="x", pady=(0, 6))

# 8. 匯入舊版學生紀錄 (資料庫)
tk.Button(
    advanced_frame,
    text="📥 匯入舊版學生紀錄 (資料庫檔案)",
    command=import_old_data,
    font=("Segoe UI", 10),
    bg="#F3F4F6",
    fg="#1F2937",
    relief="solid",
    bd=1,
    height=1
).pack(fill="x")

footer_label = tk.Label(
    main,
    text="支援 GitHub 雲端線上一鍵自動更新 ｜ 隨身碟離線安全更新 ｜ 學生作答全面保護",
    font=("Segoe UI", 8),
    fg="#6B7280",
    bg="#F9FAFB"
)
footer_label.pack(side="bottom", pady=(10, 0))


def set_menu_mode(mode: str):
    if mode == "advanced":
        btn_mode_simple.config(bg="#E5E7EB", fg="#4B5563", font=("Segoe UI", 10))
        btn_mode_advanced.config(bg="#FFFFFF", fg="#1D4ED8", font=("Segoe UI", 10, "bold"))
        if not advanced_frame.winfo_ismapped():
            advanced_frame.pack(fill="x", before=footer_label)
        root.geometry("540x645")
    else:
        btn_mode_simple.config(bg="#FFFFFF", fg="#1D4ED8", font=("Segoe UI", 10, "bold"))
        btn_mode_advanced.config(bg="#E5E7EB", fg="#4B5563", font=("Segoe UI", 10))
        if advanced_frame.winfo_ismapped():
            advanced_frame.pack_forget()
        root.geometry("540x410")


btn_mode_simple.config(command=lambda: set_menu_mode("simple"))
btn_mode_advanced.config(command=lambda: set_menu_mode("advanced"))
set_menu_mode("simple")

unblock_app_files()
refresh_status()
root.after(200, check_existing_server_on_startup)
root.mainloop()
