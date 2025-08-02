from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from ..models import Base

# SQLite database URL
SQLALCHEMY_DATABASE_URL = "sqlite:///./jira_clone.db"

# Create engine
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False}
)

# Create session maker
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create all tables
def create_tables():
    Base.metadata.create_all(bind=engine)

# Dependency to get database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
