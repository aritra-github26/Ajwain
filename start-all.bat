@echo off
title Jira Clone - Starting All Services
echo ==========================================
echo    Jira Clone Project Management Tool
echo ==========================================
echo.
echo Starting Backend Server...
echo.

REM Start backend in a new window
start "Jira Clone Backend" cmd /k "cd /d "C:\Projects\VibeCoding\Ajwain" && C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000"

echo Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak >nul

echo.
echo Starting Frontend Server...
echo.

REM Start frontend in a new window
start "Jira Clone Frontend" cmd /k "cd /d "C:\Projects\VibeCoding\Ajwain\frontend" && python -m http.server 3000"

echo.
echo ==========================================
echo Services are starting in separate windows:
echo ==========================================
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:8000/docs
echo.
echo Press any key to close this window...
pause >nul
