@echo off
setlocal
cd /d "%~dp0"

where pythonw >nul 2>&1
if %errorlevel% equ 0 (
    start "" pythonw "%~dp0launcher.py"
    exit /b 0
)

where py >nul 2>&1
if %errorlevel% equ 0 (
    start "" py -3w "%~dp0launcher.py"
    exit /b 0
)

where python >nul 2>&1
if %errorlevel% equ 0 (
    start "" python "%~dp0launcher.py"
    exit /b 0
)

for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python*") do (
    if exist "%%~D\pythonw.exe" (
        start "" "%%~D\pythonw.exe" "%~dp0launcher.py"
        exit /b 0
    )
    if exist "%%~D\python.exe" (
        start "" "%%~D\python.exe" "%~dp0launcher.py"
        exit /b 0
    )
)

echo [錯誤] 找不到可用的 Python 執行環境。
echo 請先安裝 Python (建議 3.10 以上)，並確認安裝時有勾選「Add Python to PATH」。
pause
exit /b 1
