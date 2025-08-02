from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database.connection import get_db
from ..schemas import Sprint, SprintCreate, SprintUpdate, WorkItem
from ..services import SprintService

router = APIRouter(prefix="/sprints", tags=["sprints"])

@router.post("/", response_model=Sprint)
def create_sprint(sprint: SprintCreate, db: Session = Depends(get_db)):
    service = SprintService(db)
    return service.create_sprint(sprint)

@router.get("/{sprint_id}", response_model=Sprint)
def get_sprint(sprint_id: int, db: Session = Depends(get_db)):
    service = SprintService(db)
    sprint = service.get_sprint(sprint_id)
    if not sprint:
        raise HTTPException(status_code=404, detail="Sprint not found")
    return sprint

@router.get("/project/{project_id}", response_model=List[Sprint])
def get_sprints_by_project(project_id: int, db: Session = Depends(get_db)):
    service = SprintService(db)
    return service.get_sprints_by_project(project_id)

@router.get("/{sprint_id}/items", response_model=List[WorkItem])
def get_sprint_items(sprint_id: int, db: Session = Depends(get_db)):
    service = SprintService(db)
    return service.get_sprint_items(sprint_id)

@router.put("/{sprint_id}", response_model=Sprint)
def update_sprint(sprint_id: int, sprint_update: SprintUpdate, db: Session = Depends(get_db)):
    service = SprintService(db)
    sprint = service.update_sprint(sprint_id, sprint_update)
    if not sprint:
        raise HTTPException(status_code=404, detail="Sprint not found")
    return sprint

@router.delete("/{sprint_id}")
def delete_sprint(sprint_id: int, db: Session = Depends(get_db)):
    service = SprintService(db)
    if not service.delete_sprint(sprint_id):
        raise HTTPException(status_code=404, detail="Sprint not found")
    return {"message": "Sprint deleted successfully"}
