@echo off
title Jira Clone - Frontend Server
echo ========================================
echo Starting Jira Clone Frontend Server...
echo ========================================
echo.
echo Changing to frontend directory...
cd /d "%~dp0frontend"

REM Check if we're in the right directory
if not exist "index.html" (
    echo ERROR: Frontend files not found!
    echo Please make sure you're running this from the project root directory.
    echo Expected to find: frontend\index.html
    pause
    exit /b 1
)

echo Starting HTTP server on port 3000...
echo Frontend available at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

python -m http.server 3000

echo.
echo Frontend server stopped.
pause
