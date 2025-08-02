from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from ..models import ItemType, Priority, Status, SprintStatus

# Base schemas
class ProjectBase(BaseModel):
    name: str
    key: str
    description: Optional[str] = None

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None

class Project(ProjectBase):
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Sprint schemas
class SprintBase(BaseModel):
    name: str
    goal: Optional[str] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None

class SprintCreate(SprintBase):
    project_id: int

class SprintUpdate(BaseModel):
    name: Optional[str] = None
    goal: Optional[str] = None
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    status: Optional[SprintStatus] = None

class Sprint(SprintBase):
    id: int
    status: SprintStatus
    project_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Work Item schemas
class WorkItemBase(BaseModel):
    title: str
    description: Optional[str] = None
    item_type: ItemType
    priority: Priority = Priority.MEDIUM
    story_points: Optional[int] = None
    assignee: Optional[str] = None
    reporter: Optional[str] = None

class WorkItemCreate(WorkItemBase):
    project_id: int
    parent_id: Optional[int] = None
    sprint_id: Optional[int] = None

class WorkItemUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[Status] = None
    priority: Optional[Priority] = None
    story_points: Optional[int] = None
    assignee: Optional[str] = None
    reporter: Optional[str] = None
    sprint_id: Optional[int] = None

class WorkItem(WorkItemBase):
    id: int
    key: str
    status: Status
    project_id: int
    parent_id: Optional[int] = None
    sprint_id: Optional[int] = None
    created_at: datetime
    updated_at: datetime
    children: List['WorkItem'] = []
    
    class Config:
        from_attributes = True

# Update forward references
WorkItem.model_rebuild()
