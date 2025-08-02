@echo off
echo ========================================
echo Starting Jira Clone Backend Server...
echo ========================================
echo.
echo Current Directory: %CD%
echo Python Path: C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe
echo.

REM Check if virtual environment exists
if not exist "C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe" (
    echo ERROR: Virtual environment not found!
    echo Expected at: C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe
    echo Please ensure the virtual environment is set up correctly.
    pause
    exit /b 1
)

REM Check if we're in the correct directory
if not exist "backend\app\main.py" (
    echo ERROR: main.py not found!
    echo Please make sure you're running this from the project root directory.
    echo Expected to find: backend\app\main.py
    pause
    exit /b 1
)

echo Starting FastAPI server...
echo Server will be available at: http://localhost:8000
echo API Documentation: http://localhost:8000/docs
echo.

C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000

echo.
echo Server stopped.
pause
