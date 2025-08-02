<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Jira Clone Project - Copilot Instructions

This is a comprehensive project management tool similar to Jira, built with FastAPI backend and vanilla JavaScript frontend.

## Project Architecture

### Backend (FastAPI)
- **Models**: SQLAlchemy models for Project, Sprint, WorkItem with hierarchical relationships
- **Services**: Business logic layer with high cohesion and low coupling
- **Routers**: API endpoints organized by domain (projects, work-items, sprints)
- **Schemas**: Pydantic models for request/response validation

### Frontend (Vanilla JS)
- **Modular Architecture**: Separate modules for API, UI utilities, and main application logic
- **Professional UI**: Modern, responsive design with Jira-like aesthetics
- **Dynamic Components**: Interactive kanban board, tree structures, modals

## Key Features
- Epic > Story > Task > Subtask hierarchy
- Sprint management (planning, active, completed states)
- Kanban board with drag-and-drop (planned)
- CRUD operations for all entities
- Professional dashboard with statistics

## Development Guidelines
- Maintain separation of concerns between frontend modules
- Use consistent error handling and user feedback
- Follow RESTful API patterns
- Implement proper form validation
- Use modern CSS with professional styling

## Code Style
- Use async/await for API calls
- Implement proper error boundaries
- Follow semantic HTML structure
- Use CSS Grid and Flexbox for layouts
- Maintain responsive design principles
