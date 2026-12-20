from __future__ import annotations
import shutil
import sys
from pathlib import Path
import tkinter as tk
from tkinter import filedialog, messagebox

def main():
    root = tk.Tk()
    root.withdraw()

    current_root = Path(__file__).resolve().parents[1]
    current_data_dir = current_root / "data"
    current_data_dir.mkdir(parents=True, exist_ok=True)

    messagebox.showinfo(
        "匯入舊版學生資料",
        "請在接下來的視窗中，選擇您「舊版本」的 APCS 練習器資料夾（例如 APCS_練習器_v1.2.0）。\n\n系統將自動匯入孩子的作答紀錄、進度與筆記，並安全保留最新版的題庫！"
    )

    old_dir_str = filedialog.askdirectory(title="請選擇舊版的 APCS 練習器資料夾")
    if not old_dir_str:
        return

    old_root = Path(old_dir_str).resolve()
    old_data_dir = old_root / "data" if (old_root / "data").is_dir() else old_root

    imported_files = []
    # 只安全匯入資料庫檔案
    for db_name in ["users.db", "apcs.db"]:
        src_db = old_data_dir / db_name
        if src_db.is_file():
            dest_db = current_data_dir / db_name
            # 若已有現存檔案，先安全備份
            if dest_db.exists():
                backup_dest = current_data_dir / f"{db_name}.bak"
                shutil.copy2(dest_db, backup_dest)
            shutil.copy2(src_db, dest_db)
            imported_files.append(db_name)

    if imported_files:
        files_str = "、".join(imported_files)
        messagebox.showinfo(
            "匯入成功",
            f"🎉 成功匯入學生資料：{files_str}！\n\n孩子的作答紀錄、進度與筆記已全部接軌。\n題庫保持最新狀態（含 28 週通關挑戰共 214 題）。"
        )
    else:
        messagebox.showwarning(
            "未找到資料庫檔案",
            f"在所選的資料夾中沒有找到 users.db 或 apcs.db。\n請確認選擇的是舊版 APCS 練習器的資料夾。"
        )

if __name__ == "__main__":
    main()
