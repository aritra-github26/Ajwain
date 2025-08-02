from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import projects, work_items, sprints
from .database.connection import create_tables

# Create FastAPI app
app = FastAPI(
    title="Jira Clone API",
    description="A comprehensive project management tool with Jira-like functionality",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(projects.router, prefix="/api")
app.include_router(work_items.router, prefix="/api")
app.include_router(sprints.router, prefix="/api")

# Create database tables on startup
@app.on_event("startup")
def startup_event():
    create_tables()

@app.get("/")
def read_root():
    return {"message": "Jira Clone API is running! Visit /docs for API documentation"}

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}

@app.get("/frontend")
def frontend_redirect():
    return {"message": "Frontend available at: http://localhost:3000 (serve frontend folder separately)"}
