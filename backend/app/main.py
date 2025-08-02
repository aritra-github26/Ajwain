from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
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

# Mount static files for frontend
app.mount("/static", StaticFiles(directory="frontend"), name="static")

# Create database tables on startup
@app.on_event("startup")
def startup_event():
    create_tables()

@app.get("/")
def read_root():
    return RedirectResponse(url="/static/index.html")

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}
