# APCS 學習小幫手 - 解除 Windows 封鎖並啟動 Launcher
$ErrorActionPreference = "SilentlyContinue"
$AppRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $AppRoot

Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "  APCS 學習小幫手 - 解除檔案封鎖並啟動" -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "[1/2] 正在解除資料夾內所有檔案的網際網路封鎖標記..." -ForegroundColor Yellow

Get-ChildItem -Path $AppRoot -Recurse -File | ForEach-Object {
    Unblock-File -Path $_.FullName
}

Write-Host "[2/2] 正在啟動 APCS 學習小幫手 Launcher..." -ForegroundColor Green
$Launcher = Join-Path $AppRoot "launcher.py"

if (Get-Command pythonw -ErrorAction SilentlyContinue) {
    Start-Process -FilePath "pythonw" -ArgumentList "`"$Launcher`"" -WorkingDirectory $AppRoot
} elseif (Get-Command py -ErrorAction SilentlyContinue) {
    Start-Process -FilePath "py" -ArgumentList "-3w `"$Launcher`"" -WorkingDirectory $AppRoot
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    Start-Process -FilePath "python" -ArgumentList "`"$Launcher`"" -WorkingDirectory $AppRoot
} else {
    Write-Host "[錯誤] 找不到可用的 Python 環境，請先安裝 Python 3.10 以上版本。" -ForegroundColor Red
    Read-Host "按 Enter 結束"
    exit 1
}
