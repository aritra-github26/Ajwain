@echo off
cd /d "C:\Projects\VibeCoding\Ajwain"
echo Starting backend server from: %CD%
"C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe" -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
pause
