# 🚀 Quick Start Guide for Jira Clone

## How to Run Your Jira Clone Project

### ⚡ Fastest Method (Windows)

1. **Start Backend**: Double-click `start-backend.bat`
   - This will start the FastAPI server on http://localhost:8000
   - Wait for "Application startup complete" message

2. **Start Frontend**: Double-click `start-frontend.bat`
   - This will start the frontend server on http://localhost:3000
   - Your browser should open automatically

3. **Access Application**: Go to http://localhost:3000

### 🎯 Alternative Methods

#### Method 1: VS Code Tasks
1. Press `Ctrl+Shift+P` → "Tasks: Run Task" → "Start Jira Clone Backend"
2. Open new terminal → `cd frontend` → `python -m http.server 3000`

#### Method 2: Manual Commands
```cmd
# Terminal 1 - Backend
C:\Projects\VibeCoding\Ajwain\.venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000

# Terminal 2 - Frontend  
cd frontend
python -m http.server 3000
```

### 📍 Access Points

- **🏠 Main Application**: http://localhost:3000
- **📚 API Documentation**: http://localhost:8000/docs
- **🔍 API Health Check**: http://localhost:8000/api/health
- **📖 Alternative API Docs**: http://localhost:8000/redoc

### ✅ Verification Steps

1. **Backend Running**: Visit http://localhost:8000/docs - you should see Swagger API documentation
2. **Frontend Running**: Visit http://localhost:3000 - you should see the Jira Clone dashboard
3. **Database Working**: Try creating a project through the UI

### 🛠️ Troubleshooting

**Backend Issues:**
- Port 8000 busy? → Kill other processes or change port
- Import errors? → Ensure you're in project root directory
- Dependencies missing? → Virtual environment is pre-configured

**Frontend Issues:**  
- Port 3000 busy? → Use different port: `python -m http.server 3001`
- API not connecting? → Ensure backend is running on port 8000
- Blank page? → Check browser console for errors

### 🎮 Using the Application

1. **Create Project**: Click "Projects" → "Create Project"
2. **Add Work Items**: Select project → Use sidebar quick actions
3. **Manage Sprints**: Go to "Sprints" view → Create and manage sprints
4. **Kanban Board**: Switch to "Board" view → Track work item progress

### 🏗️ Architecture

- **Backend**: FastAPI + SQLAlchemy + SQLite
- **Frontend**: Vanilla JavaScript + HTML + CSS
- **Database**: SQLite (created automatically)
- **Design**: Professional Jira-inspired UI

Your Jira Clone is ready to use! 🎉
