# APCS 學習小幫手（v1.3.3）

本專案提供 APCS 觀念題與實作題的本機互動練習環境，支援 Google 帳號登入同步、離線／GitHub 雲端一鍵更新與學生作答進度保護。

## 快速啟動

1. 確認電腦已安裝 Python 3.10 以上版本，並安裝相依套件：
   ```bash
   pip install -r requirements.txt
   ```
2. 雙擊 `啟動APCS練習器.bat`（或執行 `python launcher.py`）開啟 Launcher。
3. 點擊 **「🚀 開啟 APCS 學習小幫手」**，瀏覽器會自動開啟 `http://localhost:8000/`。

## 常見問題排解

### 1. Windows 顯示「安全性警告」或「Windows 已保護您的電腦」無法打開 `.bat`
從網路下載的壓縮檔會被 Windows 標記為「來自網際網路」，導致執行 `.bat` 時被 SmartScreen 擋住：
- **方法 A（推薦）**：解壓縮前對 `.zip` 檔（或解壓後對 `啟動APCS練習器.bat`）按**右鍵 → 內容** → 勾選最下方的 **「解除封鎖」** → 確定。
- **方法 B**：在專案資料夾開啟 PowerShell，執行 `Get-ChildItem -Recurse | Unblock-File`。
- **方法 C**：於藍色警告視窗點「其他資訊」→「仍要執行」，或直接執行 `python launcher.py`。

### 2. Google 登入無法使用或按鈕沒反應
- 請在 Launcher 點擊 **「⚙️ 設定 Google 登入 (GOOGLE_CLIENT_ID)」**，貼上你的 Google OAuth 2.0 用戶端 ID（程式會自動寫入專案根目錄的 `.env` 並重啟服務）。
- 確認瀏覽器網址為 **`http://localhost:8000/`**（若以 `127.0.0.1:8000` 開啟首頁，v1.3.3 會自動導向 `localhost:8000`）。
- 確認 Google Cloud Console →「憑證」→ 該 OAuth 2.0 用戶端 ID 的「已授權的 JavaScript 來源」包含 `http://localhost:8000`。

## 雲端自動更新

在 Launcher 點擊 **「🌐 線上檢查更新 (GitHub 雲端一鍵下載)」** 即可自動連線 `andyc1ai99-hub/apcs-practice` 下載最新版本，更新過程會自動備份並保留 `data/*.db` 學生作答資料。
