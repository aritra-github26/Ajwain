@echo off
title Jira Clone - Quick Start
:start
cls
echo.
echo    ╔═══════════════════════════════════════╗
echo    ║       Jira Clone Quick Start          ║
echo    ╚═══════════════════════════════════════╝
echo.
echo Choose an option:
echo.
echo [1] Start Backend Only (Port 8000)
echo [2] Start Frontend Only (Port 3000)  
echo [3] Start Both Services (Recommended)
echo [4] Exit
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" goto backend
if "%choice%"=="2" goto frontend
if "%choice%"=="3" goto both
if "%choice%"=="4" goto exit
echo Invalid choice. Please try again.
goto start

:backend
echo.
echo Starting Backend Server...
cd /d "%~dp0"
C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
goto end

:frontend
echo.
echo Starting Frontend Server...
cd /d "%~dp0frontend"
python -m http.server 3000
goto end

:both
echo.
echo Starting Backend Server...
start "Backend" cmd /k "cd /d "%~dp0" && C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000"
timeout /t 2 /nobreak >nul

echo Starting Frontend Server...
start "Frontend" cmd /k "cd /d "%~dp0frontend" && python -m http.server 3000"

echo.
echo ✓ Both services are starting in separate windows
echo.
echo ==========================================
echo  🌐 Access your Jira Clone here:
echo ==========================================
echo  Frontend: http://localhost:3000
echo  Backend:  http://localhost:8000  
echo  API Docs: http://localhost:8000/docs
echo ==========================================
echo.
goto end

:exit
echo Goodbye!
goto end

:end
echo.
echo Press any key to close...
pause >nul
