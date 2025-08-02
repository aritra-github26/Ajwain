from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database.connection import get_db
from ..schemas import WorkItem, WorkItemCreate, WorkItemUpdate
from ..services import WorkItemService

router = APIRouter(prefix="/work-items", tags=["work-items"])

@router.post("/", response_model=WorkItem)
def create_work_item(work_item: WorkItemCreate, db: Session = Depends(get_db)):
    service = WorkItemService(db)
    return service.create_work_item(work_item)

@router.get("/{item_id}", response_model=WorkItem)
def get_work_item(item_id: int, db: Session = Depends(get_db)):
    service = WorkItemService(db)
    work_item = service.get_work_item(item_id)
    if not work_item:
        raise HTTPException(status_code=404, detail="Work item not found")
    return work_item

@router.get("/project/{project_id}", response_model=List[WorkItem])
def get_work_items_by_project(project_id: int, db: Session = Depends(get_db)):
    service = WorkItemService(db)
    return service.get_work_items_by_project(project_id)

@router.get("/project/{project_id}/epics", response_model=List[WorkItem])
def get_epics_by_project(project_id: int, db: Session = Depends(get_db)):
    service = WorkItemService(db)
    return service.get_epics_by_project(project_id)

@router.get("/parent/{parent_id}", response_model=List[WorkItem])
def get_work_items_by_parent(parent_id: int, db: Session = Depends(get_db)):
    service = WorkItemService(db)
    return service.get_work_items_by_parent(parent_id)

@router.put("/{item_id}", response_model=WorkItem)
def update_work_item(item_id: int, work_item_update: WorkItemUpdate, db: Session = Depends(get_db)):
    service = WorkItemService(db)
    work_item = service.update_work_item(item_id, work_item_update)
    if not work_item:
        raise HTTPException(status_code=404, detail="Work item not found")
    return work_item

@router.delete("/{item_id}")
def delete_work_item(item_id: int, db: Session = Depends(get_db)):
    service = WorkItemService(db)
    if not service.delete_work_item(item_id):
        raise HTTPException(status_code=404, detail="Work item not found")
    return {"message": "Work item deleted successfully"}
