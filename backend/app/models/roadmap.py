from beanie import Document, Link
from app.models.user import User
from typing import List, Dict, Any
from datetime import datetime

class RoadmapStep(Document):
    title: str
    description: str
    duration: str
    resources: List[Dict[str, str]]
    status: str = "To Do" # To Do, In Progress, Completed

class Roadmap(Document):
    user: Link[User]
    target_role: str
    steps: List[Dict[str, Any]]
    progress_percentage: float = 0.0
    created_at: datetime = datetime.utcnow()

    class Settings:
        name = "roadmaps"
