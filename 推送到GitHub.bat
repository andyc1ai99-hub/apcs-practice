@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title 🚀 APCS 學習小幫手 - 推送到 GitHub 發布工具

echo =======================================================
echo          APCS 學習小幫手 ── 推送到 GitHub 發布工具
echo =======================================================
echo.

REM 檢查是否安裝 Git
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [❌ 錯誤] 本電腦未安裝 Git，請先安裝 Git for Windows。
    echo 下載網址：https://git-scm.com/
    pause
    exit /b 1
)

echo [1/4] 檢查 Git 倉庫狀態...
git rev-parse --is-inside-work-tree >nul 2>&1
if %errorlevel% neq 0 (
    echo 初始化 Git 倉庫...
    git init
    git branch -M main
)

REM 檢查遠端 origin
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ⚠️ 尚未設定 GitHub 遠端倉庫位址！
    echo 預設倉庫位址為：https://github.com/andyc1ai99-hub/apcs-practice.git
    echo.
    set /p REPO_URL="請確認或輸入 GitHub 倉庫網址 [直接按 Enter 使用預設]: "
    if "!REPO_URL!"=="" set REPO_URL=https://github.com/andyc1ai99-hub/apcs-practice.git
    echo 關聯遠端倉庫：!REPO_URL!
    git remote add origin !REPO_URL!
) else (
    for /f "tokens=*" %%i in ('git remote get-url origin') do set CURRENT_ORIGIN=%%i
    echo 已連線遠端倉庫：!CURRENT_ORIGIN!
)

echo.
echo [2/4] 準備提交變更 (安全排除學生資料庫與暫存檔案)...
git branch -M main
git add -A

REM 檢查是否有檔案變更需要 Commit
git status --porcelain >nul 2>&1
for /f %%i in ('git status --porcelain') do (
    set HAS_CHANGES=1
    goto commit_step
)

echo 本地目前無新變更，將直接進行推送確認。
goto push_step

:commit_step
echo.
set /p COMMIT_MSG="請輸入更新說明 [直接按 Enter 則自動以版號提交]: "
if "%COMMIT_MSG%"=="" set COMMIT_MSG=Release update via push_to_github
git commit -m "%COMMIT_MSG%"

:push_step
echo.
echo [3/4] 正在推送到 GitHub (origin main)...
echo 如果是第一次推送且彈出登入視窗，請依照 GitHub 提示授權登入。
echo.
git push -u origin main

if %errorlevel% equ 0 (
    echo.
    echo =======================================================
    echo 🎉 推送成功！您的最新版 APCS 學習小幫手已發布至 GitHub！
    echo 學生或其它電腦只要點擊 Launcher 的「線上檢查更新」
    echo 即可自動連線 GitHub 比較並一鍵更新！
    echo =======================================================
) else (
    echo.
    echo ⚠️ 推送遭遇問題，請確認：
    echo 1. 您是否已在 GitHub 建立名為 apcs-practice 的 Repository？
    echo 2. 若為公開或私有倉庫，是否有推送權限並已完成登入？
    echo 3. 若 GitHub 遠端已有衝突，可嘗試手動執行：git push -u origin main --force
)

echo.
pause
