# 🚀 Jira Clone - Project Management Tool

[![Python](https://img.shields.io/badge/Python-3.8%2B-blue.svg)](https://www.python.org/downloads/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688.svg)](https://fastapi.tiangolo.com/)
[![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-1.4.50-red.svg)](https://www.sqlalchemy.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A comprehensive project management tool built with **FastAPI** backend and **vanilla JavaScript** frontend, providing Jira-like functionality for agile development teams.

> 🎯 **Perfect for**: Development teams, project managers, and anyone who needs a simple yet powerful project tracking tool.

## 📸 Screenshots

```
🎨 Professional Jira-inspired interface
📊 Interactive dashboard with project statistics  
📋 Kanban board for visual work tracking
🌳 Hierarchical work item structure (Epic → Story → Task → Subtask)
🏃‍♂️ Sprint management with planning and tracking
```

## ✨ Features

### 🎯 Core Functionality
- **📁 Hierarchical Work Items**: Create and manage Epics, Stories, Tasks, and Subtasks in a tree-like structure
- **🏃‍♂️ Sprint Management**: Plan, start, and complete sprints with proper tracking
- **📋 Kanban Board**: Visual board to track work items through different stages (To Do, In Progress, Done)
- **🚀 Project Management**: Create and manage multiple projects with unique keys
- **📊 Dashboard**: Overview with statistics and recent activity
- **🔍 Search & Filter**: Find work items quickly with built-in search functionality

### 🎨 Professional UI
- Modern, responsive design inspired by Jira
- Interactive components with smooth animations
- Professional color scheme and typography
- Mobile-friendly responsive layout
- Intuitive navigation and user experience

## 🛠️ Technology Stack

### Backend
- **🔥 FastAPI**: Modern, fast web framework for building APIs with automatic interactive documentation
- **🗃️ SQLAlchemy**: SQL toolkit and Object-Relational Mapping (ORM) library
- **💾 SQLite**: Lightweight database perfect for development and small deployments
- **✅ Pydantic**: Data validation using Python type annotations
- **🌐 CORS**: Cross-Origin Resource Sharing enabled for development

### Frontend
- **🌐 HTML5**: Semantic markup structure with accessibility in mind
- **🎨 CSS3**: Modern styling with Grid, Flexbox, and animations
- **⚡ Vanilla JavaScript**: No framework dependencies, modular ES6+ architecture
- **🎯 Font Awesome**: Professional icon library
- **📱 Responsive Design**: Mobile-first approach

## 📁 Project Structure

```
jira-clone/
├── 📁 backend/                 # FastAPI Backend
│   └── 📁 app/
│       ├── 🐍 main.py          # FastAPI application entry point
│       ├── 📁 routers/         # API route handlers
│       │   ├── projects.py     # Project management endpoints
│       │   ├── work_items.py   # Work item CRUD operations
│       │   └── sprints.py      # Sprint management endpoints
│       ├── 📁 services/        # Business logic layer
│       ├── 📁 schemas/         # Pydantic request/response models
│       ├── 📁 models/          # SQLAlchemy database models
│       └── 📁 database/        # Database connection and config
├── 📁 frontend/                # Frontend Application
│   ├── 🌐 index.html          # Main HTML file
│   ├── 📁 css/
│   │   └── 🎨 styles.css      # Complete styling
│   └── 📁 js/
│       ├── 🔌 api.js          # API client and utilities
│       ├── 🎯 ui.js           # UI management and utilities
│       └── ⚡ app.js          # Main application logic
├── 🚀 quick-start.bat         # One-click startup (Windows)
├── 🔧 start-backend.bat       # Backend only
├── 🌐 start-frontend.bat      # Frontend only
├── 📋 requirements.txt        # Python dependencies
├── 💾 jira_clone.db          # SQLite database
└── 📖 README.md              # You are here!
```

## 🚀 Quick Start

### 🎯 **Easiest Way (One-Click)**

1. **📥 Clone the repository**:
   ```bash
   git clone https://github.com/YOUR-USERNAME/jira-clone.git
   cd jira-clone
   ```

2. **🎮 Run the application**:
   - **Windows**: Double-click `quick-start.bat` and choose option 3
   - **Manual**: Follow the manual setup below

3. **🌐 Access your application**:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:8000
   - **API Documentation**: http://localhost:8000/docs

### 📋 **Alternative Startup Methods**

| Method | Backend | Frontend | Best For |
|--------|---------|----------|----------|
| `quick-start.bat` | ✅ | ✅ | **Recommended** - One-click startup |
| `start-backend.bat` | ✅ | ❌ | Backend development |
| `start-frontend.bat` | ❌ | ✅ | Frontend development |
| VS Code Tasks | ✅ | Manual | Developers using VS Code |

## 🔧 Installation and Setup

### 📋 Prerequisites
- **Python 3.8+** (Python 3.13+ recommended)
- **pip** (Python package installer)
- **Git** (for cloning the repository)
- **Web Browser** (Chrome, Firefox, Safari, Edge)

### 🛠️ Manual Setup

#### Step 1: Backend Setup

1. **📁 Navigate to project directory**:
   ```bash
   cd path/to/jira-clone
   ```

2. **🐍 Create and activate virtual environment** (if not already exists):
   ```bash
   python -m venv .venv
   
   # Windows
   .venv\Scripts\activate
   
   # macOS/Linux
   source .venv/bin/activate
   ```

3. **📦 Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **🚀 Start the FastAPI server**:
   ```bash
   # Windows (using the virtual environment)
   .venv\Scripts\python.exe -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
   
   # macOS/Linux
   python -m uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
   ```

5. **✅ Verify backend is running**:
   - API Health: http://localhost:8000/api/health
   - Documentation: http://localhost:8000/docs

#### Step 2: Frontend Setup

1. **🌐 Start the frontend server**:
   ```bash
   cd frontend
   python -m http.server 3000
   ```

2. **🎉 Access the application**:
   Open your browser and go to http://localhost:3000
   ```bash
   cd frontend
   python -m http.server 3000
   ```

2. **Access the application**:
   Open your browser and go to http://localhost:3000

## 🎮 Usage Guide

### 🚀 Getting Started

1. **🏢 Create a Project**:
   - Click on "Projects" in the navigation
   - Click "Create Project" button
   - Fill in project name, key, and description
   - Save to create your first project

2. **📝 Create Work Items**:
   - Select a project from the sidebar
   - Use quick action buttons to create Epics, Stories, or Tasks
   - Fill in the required information (title, description, priority)
   - Create hierarchical relationships (Epic → Story → Task → Subtask)

3. **🏃‍♂️ Manage Sprints**:
   - Go to the "Sprints" view
   - Create a new sprint with start/end dates
   - Add work items to the sprint
   - Start the sprint when ready to begin development
   - Complete when all work is done

4. **📋 Use the Kanban Board**:
   - Go to the "Board" view
   - Select an active sprint from the dropdown
   - View and manage work items across different statuses
   - Drag items between columns (future enhancement)

### 🌳 Work Item Hierarchy

The application supports a hierarchical structure similar to Jira:

| Type | Purpose | Parent | Children |
|------|---------|--------|----------|
| **🎯 Epic** | Large body of work (e.g., "User Authentication") | None | Stories |
| **📖 Story** | User story or feature requirement | Epic | Tasks |
| **⚙️ Task** | Technical task or work item | Story/Epic | Subtasks |
| **🔧 Subtask** | Small breakdown of work | Task | None |

### 🎨 UI Components

- **🏠 Dashboard**: Project overview with statistics and recent activity
- **📁 Projects**: Create, view, and manage projects
- **📋 Work Items**: Hierarchical view of all work items
- **🏃‍♂️ Sprints**: Sprint planning and management
- **🎯 Board**: Kanban-style board for active sprints

## 🔗 API Endpoints

### 📁 Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/projects/` | 📋 List all projects |
| `POST` | `/api/projects/` | ➕ Create a new project |
| `GET` | `/api/projects/{id}` | 🔍 Get project details |
| `PUT` | `/api/projects/{id}` | ✏️ Update project |
| `DELETE` | `/api/projects/{id}` | 🗑️ Delete project |

### 📝 Work Items
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/work-items/project/{project_id}` | 📋 Get work items by project |
| `POST` | `/api/work-items/` | ➕ Create a new work item |
| `GET` | `/api/work-items/{id}` | 🔍 Get work item details |
| `PUT` | `/api/work-items/{id}` | ✏️ Update work item |
| `DELETE` | `/api/work-items/{id}` | 🗑️ Delete work item |

### 🏃‍♂️ Sprints
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/sprints/project/{project_id}` | 📋 Get sprints by project |
| `POST` | `/api/sprints/` | ➕ Create a new sprint |
| `GET` | `/api/sprints/{id}` | 🔍 Get sprint details |
| `PUT` | `/api/sprints/{id}` | ✏️ Update sprint |
| `DELETE` | `/api/sprints/{id}` | 🗑️ Delete sprint |

### 🔧 System
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | ❤️ Health check |
| `GET` | `/docs` | 📖 Interactive API documentation |
| `GET` | `/redoc` | 📚 Alternative API documentation |

**💡 Tip**: Visit http://localhost:8000/docs for interactive API testing!

## 🏗️ Architecture Principles

### 🎯 High Cohesion, Low Coupling
- **🔧 Services Layer**: Business logic is completely separated from API routes
- **📦 Modular Frontend**: JavaScript is split into focused modules (API, UI, App)
- **🗂️ Clear Separation**: Database models, schemas, and services are distinct and well-organized

### 🏆 Professional Development Practices
- **⚠️ Error Handling**: Comprehensive error handling with user-friendly messages
- **✅ Validation**: Input validation on both frontend and backend
- **📱 Responsive Design**: Mobile-first approach with professional styling
- **📁 Code Organization**: Clear file structure and consistent naming conventions
- **🔒 Type Safety**: Pydantic schemas ensure data integrity
- **📊 API Documentation**: Automatic OpenAPI/Swagger documentation

### 🧩 Design Patterns
- **Repository Pattern**: Data access abstraction through services
- **MVC Architecture**: Clear separation of concerns
- **RESTful API**: Standard HTTP methods and status codes
- **Modular JavaScript**: ES6 modules for maintainable frontend code

## 🚧 Development

### 🆕 Adding New Features

#### Backend Development
1. **📊 Models**: Add SQLAlchemy models in `backend/app/models/`
2. **🔧 Services**: Create business logic in `backend/app/services/`
3. **🌐 Routes**: Add API endpoints in `backend/app/routers/`
4. **📋 Schemas**: Update Pydantic models in `backend/app/schemas/`

#### Frontend Development
1. **🔌 API Layer**: Add API methods in `js/api.js`
2. **🎨 UI Components**: Create components in `js/ui.js`
3. **⚡ Business Logic**: Implement features in `js/app.js`
4. **🎯 Styling**: Add styles in `css/styles.css`

### 📝 Code Style Guidelines
- **🔄 Async Operations**: Use async/await for all asynchronous operations
- **⚠️ Error Handling**: Implement proper error boundaries and user feedback
- **🌐 RESTful Design**: Follow REST principles for API design
- **📏 Naming Conventions**: Use clear, descriptive variable and function names
- **📖 Documentation**: Write self-documenting code with meaningful comments
- **🧪 Testing**: Write tests for critical functionality (future enhancement)

### 🔧 Development Tools
- **📊 API Testing**: Use the built-in Swagger UI at `/docs`
- **🔍 Debugging**: Browser DevTools for frontend, Python debugger for backend
- **📱 Responsive Testing**: Browser responsive mode for mobile testing
- **🔄 Hot Reload**: Backend auto-reloads on changes, frontend requires manual refresh

## 🛠️ Troubleshooting

### 🔧 Common Issues

#### ❌ Backend Not Starting
- **Issue**: Virtual environment not found
- **Solution**: Check if `.venv` directory exists and contains Python executable
- **Fix**: Run `python -m venv .venv` to recreate virtual environment

#### ❌ Frontend Not Loading
- **Issue**: Port 3000 already in use
- **Solution**: Use a different port: `python -m http.server 3001`
- **Alternative**: Check and kill processes using port 3000

#### ❌ API Connection Failed
- **Issue**: Backend server not responding
- **Solution**: 
  1. Verify backend is running: http://localhost:8000/api/health
  2. Check console for CORS errors
  3. Ensure ports 8000 and 3000 are not blocked by firewall

#### ❌ Database Errors
- **Issue**: SQLAlchemy version conflicts
- **Solution**: The project uses SQLAlchemy 1.4.50 for Python 3.13 compatibility
- **Fix**: Install exact version: `pip install SQLAlchemy==1.4.50`

#### ❌ Import/Module Errors
- **Issue**: Python can't find modules
- **Solution**: Always run from project root directory
- **Check**: Current directory should contain `backend/` and `frontend/` folders

### 🔍 Debugging Steps

1. **✅ Verify Installation**:
   ```bash
   python --version  # Should be 3.8+
   pip list | grep fastapi  # Should show FastAPI 0.104.1
   ```

2. **🔍 Check Logs**:
   - Backend logs appear in terminal where uvicorn is running
   - Frontend errors appear in browser console (F12)

3. **🌐 Test API Directly**:
   - Visit http://localhost:8000/docs for interactive API testing
   - Use curl or Postman for API testing

4. **📱 Browser Compatibility**:
   - Use modern browsers (Chrome 90+, Firefox 88+, Safari 14+)
   - Enable JavaScript in browser settings

### 🆘 Getting Help

If you're still having issues:

1. **📚 Check Documentation**: Review this README thoroughly
2. **🔍 Search Issues**: Look for similar problems in repository issues
3. **📝 Create Issue**: Provide error messages, system info, and steps to reproduce
4. **💬 Ask Community**: Join discussions in repository

## 🔮 Future Enhancements

### 🎯 Planned Features
- **👤 User Authentication**: Login/logout with role-based permissions
- **⚡ Real-time Collaboration**: Live updates using WebSockets
- **📊 Advanced Reporting**: Charts, burndown reports, and analytics
- **📎 File Attachments**: Upload and attach files to work items
- **💬 Comments System**: Add comments and discussions to work items
- **🔗 External Integrations**: Git, CI/CD, Slack, and other tools
- **🎨 Custom Boards**: Advanced board customization and views
- **🖱️ Drag & Drop**: Intuitive kanban board interactions
- **🔍 Advanced Search**: Full-text search with filters and sorting
- **📱 Mobile App**: Native mobile application
- **🌙 Dark Mode**: Alternative UI theme
- **📧 Notifications**: Email and in-app notifications

### 🏗️ Technical Improvements
- **🧪 Testing Suite**: Unit, integration, and E2E tests
- **🐳 Docker Support**: Containerization for easy deployment
- **☁️ Cloud Deployment**: AWS/Azure/GCP deployment guides
- **📈 Performance**: Database optimization and caching
- **🔒 Security**: Enhanced security measures and audit logging
- **🌍 Internationalization**: Multi-language support

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

```
MIT License - feel free to use, modify, and distribute
Built for educational and demonstration purposes
Perfect for learning full-stack development
```

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### 🚀 Getting Started
1. **🍴 Fork** the repository
2. **🌿 Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **💻 Make** your changes
4. **🧪 Test** thoroughly
5. **📝 Commit** your changes (`git commit -m 'Add amazing feature'`)
6. **📤 Push** to the branch (`git push origin feature/amazing-feature`)
7. **🔄 Submit** a pull request

### 🎯 Contribution Guidelines
- Follow the existing code style and conventions
- Write clear, descriptive commit messages
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation as needed

### 🐛 Bug Reports
- Use the issue tracker to report bugs
- Include steps to reproduce the issue
- Provide system information and error messages
- Add screenshots if helpful

### 💡 Feature Requests
- Check existing issues before creating new ones
- Describe the feature and its benefits
- Provide examples or mockups if possible

## 📞 Support & Community

### 🆘 Getting Help
- **📚 Documentation**: Check this README and API docs
- **🐛 Issues**: Create an issue for bugs or questions
- **💬 Discussions**: Join repository discussions
- **📧 Contact**: Reach out to the development team

### 🌟 Show Your Support
- ⭐ Star this repository if you find it helpful
- 🐛 Report bugs and suggest improvements
- 🤝 Contribute to the codebase
- 📢 Share with your network

---

<div align="center">

### 🎉 Built with ❤️ for the Developer Community

**Happy Coding!** 🚀

[⬆️ Back to Top](#-jira-clone---project-management-tool)

</div>
