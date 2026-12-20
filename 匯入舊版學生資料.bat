@echo off
setlocal
cd /d "%~dp0"

where pythonw >nul 2>&1
if %errorlevel% equ 0 (
    start "" pythonw "%~dp0tools\import_student_data.py"
    exit /b 0
)

where py >nul 2>&1
if %errorlevel% equ 0 (
    start "" py -3w "%~dp0tools\import_student_data.py"
    exit /b 0
)

where python >nul 2>&1
if %errorlevel% equ 0 (
    start "" python "%~dp0tools\import_student_data.py"
    exit /b 0
)

for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python*") do (
    if exist "%%~D\pythonw.exe" (
        start "" "%%~D\pythonw.exe" "%~dp0tools\import_student_data.py"
        exit /b 0
    )
    if exist "%%~D\python.exe" (
        start "" "%%~D\python.exe" "%~dp0tools\import_student_data.py"
        exit /b 0
    )
)

echo [錯誤] 找不到可用的 Python 執行環境。
pause
exit /b 1
