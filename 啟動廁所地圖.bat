@echo off
cd /d "%~dp0"
where python >nul 2>&1
if errorlevel 1 (
  echo 找不到 Python。請先安裝 Python，或用靜態 HTTP 伺服器開啟 index.html。
  pause
  exit /b 1
)
start "NCU Restroom Map Server" /min python -m http.server 8765 --bind 127.0.0.1
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:8765/
