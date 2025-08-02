# 🚀 Quick Start Guide

## Running the Jira Clone Application

### Option 1: Easy One-Click Start (Recommended)
Double-click **`quick-start.bat`** and choose option 3 to start both services.

### Option 2: Manual Start
1. **Backend**: Double-click `start-backend.bat`
2. **Frontend**: Double-click `start-frontend.bat`

### Option 3: VS Code (For Developers)
1. Open the workspace in VS Code
2. Press `Ctrl+Shift+P` → "Tasks: Run Task" → "Start Jira Clone Backend"
3. Open terminal and run: `cd frontend && python -m http.server 3000`

## 🌐 Access URLs

- **Main Application**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## ✅ Verification

1. Backend should show: "Application startup complete"
2. Frontend should show: "Serving HTTP on 0.0.0.0 port 3000"
3. Open http://localhost:3000 in your browser

## 🔧 Troubleshooting

If you get any errors:
1. Make sure Python is installed
2. Make sure you're in the project root directory
3. Try running `quick-start.bat` as Administrator
4. Check that ports 3000 and 8000 are not in use

## 📁 Project Structure

```
Ajwain/
├── backend/           # FastAPI backend
├── frontend/          # HTML/CSS/JS frontend
├── quick-start.bat    # One-click startup
├── start-backend.bat  # Backend only
└── start-frontend.bat # Frontend only
```

Happy coding! 🎉
