from beanie import Document, Link
from app.models.user import User
from typing import List, Dict, Any
from datetime import datetime

class Skill(Document):
    user: Link[User]
    skill_name: str
    category: str
    current_level: int = 0
    target_level: int = 5
    priority: str = "Medium"
    recommended_resources: List[Dict[str, str]] = []
    updated_at: datetime = datetime.utcnow()

    class Settings:
        name = "skills"
