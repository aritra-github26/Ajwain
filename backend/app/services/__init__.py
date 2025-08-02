from sqlalchemy.orm import Session
from typing import List, Optional
from ..models import Project, WorkItem, Sprint, ItemType
from ..schemas import ProjectCreate, ProjectUpdate, WorkItemCreate, WorkItemUpdate, SprintCreate, SprintUpdate

class ProjectService:
    def __init__(self, db: Session):
        self.db = db
    
    def create_project(self, project: ProjectCreate) -> Project:
        db_project = Project(**project.dict())
        self.db.add(db_project)
        self.db.commit()
        self.db.refresh(db_project)
        return db_project
    
    def get_project(self, project_id: int) -> Optional[Project]:
        return self.db.query(Project).filter(Project.id == project_id).first()
    
    def get_projects(self, skip: int = 0, limit: int = 100) -> List[Project]:
        return self.db.query(Project).offset(skip).limit(limit).all()
    
    def update_project(self, project_id: int, project_update: ProjectUpdate) -> Optional[Project]:
        db_project = self.get_project(project_id)
        if db_project:
            update_data = project_update.dict(exclude_unset=True)
            for field, value in update_data.items():
                setattr(db_project, field, value)
            self.db.commit()
            self.db.refresh(db_project)
        return db_project
    
    def delete_project(self, project_id: int) -> bool:
        db_project = self.get_project(project_id)
        if db_project:
            self.db.delete(db_project)
            self.db.commit()
            return True
        return False

class WorkItemService:
    def __init__(self, db: Session):
        self.db = db
    
    def _generate_key(self, project_id: int, item_type: ItemType) -> str:
        project = self.db.query(Project).filter(Project.id == project_id).first()
        if not project:
            raise ValueError("Project not found")
        
        # Count existing items of this type in the project
        count = self.db.query(WorkItem).filter(
            WorkItem.project_id == project_id,
            WorkItem.item_type == item_type
        ).count()
        
        type_prefix = {
            ItemType.EPIC: "EP",
            ItemType.STORY: "ST", 
            ItemType.TASK: "TA",
            ItemType.SUBTASK: "SU"
        }
        
        return f"{project.key}-{type_prefix[item_type]}-{count + 1}"
    
    def create_work_item(self, work_item: WorkItemCreate) -> WorkItem:
        # Generate unique key
        key = self._generate_key(work_item.project_id, work_item.item_type)
        
        db_work_item = WorkItem(
            key=key,
            **work_item.dict()
        )
        self.db.add(db_work_item)
        self.db.commit()
        self.db.refresh(db_work_item)
        return db_work_item
    
    def get_work_item(self, item_id: int) -> Optional[WorkItem]:
        return self.db.query(WorkItem).filter(WorkItem.id == item_id).first()
    
    def get_work_items_by_project(self, project_id: int) -> List[WorkItem]:
        return self.db.query(WorkItem).filter(WorkItem.project_id == project_id).all()
    
    def get_work_items_by_parent(self, parent_id: int) -> List[WorkItem]:
        return self.db.query(WorkItem).filter(WorkItem.parent_id == parent_id).all()
    
    def get_epics_by_project(self, project_id: int) -> List[WorkItem]:
        return self.db.query(WorkItem).filter(
            WorkItem.project_id == project_id,
            WorkItem.item_type == ItemType.EPIC
        ).all()
    
    def update_work_item(self, item_id: int, work_item_update: WorkItemUpdate) -> Optional[WorkItem]:
        db_work_item = self.get_work_item(item_id)
        if db_work_item:
            update_data = work_item_update.dict(exclude_unset=True)
            for field, value in update_data.items():
                setattr(db_work_item, field, value)
            self.db.commit()
            self.db.refresh(db_work_item)
        return db_work_item
    
    def delete_work_item(self, item_id: int) -> bool:
        db_work_item = self.get_work_item(item_id)
        if db_work_item:
            self.db.delete(db_work_item)
            self.db.commit()
            return True
        return False

class SprintService:
    def __init__(self, db: Session):
        self.db = db
    
    def create_sprint(self, sprint: SprintCreate) -> Sprint:
        db_sprint = Sprint(**sprint.dict())
        self.db.add(db_sprint)
        self.db.commit()
        self.db.refresh(db_sprint)
        return db_sprint
    
    def get_sprint(self, sprint_id: int) -> Optional[Sprint]:
        return self.db.query(Sprint).filter(Sprint.id == sprint_id).first()
    
    def get_sprints_by_project(self, project_id: int) -> List[Sprint]:
        return self.db.query(Sprint).filter(Sprint.project_id == project_id).all()
    
    def update_sprint(self, sprint_id: int, sprint_update: SprintUpdate) -> Optional[Sprint]:
        db_sprint = self.get_sprint(sprint_id)
        if db_sprint:
            update_data = sprint_update.dict(exclude_unset=True)
            for field, value in update_data.items():
                setattr(db_sprint, field, value)
            self.db.commit()
            self.db.refresh(db_sprint)
        return db_sprint
    
    def delete_sprint(self, sprint_id: int) -> bool:
        db_sprint = self.get_sprint(sprint_id)
        if db_sprint:
            self.db.delete(db_sprint)
            self.db.commit()
            return True
        return False
    
    def get_sprint_items(self, sprint_id: int) -> List[WorkItem]:
        return self.db.query(WorkItem).filter(WorkItem.sprint_id == sprint_id).all()
