from beanie import Document, Link
from app.models.user import User
from typing import List, Dict, Any, Optional
from datetime import datetime

class Resume(Document):
    user: Link[User]
    filename: str
    file_path: str
    parsed_content: Dict[str, Any]
    ats_score: Optional[float] = None
    suggestions: List[str] = []
    created_at: datetime = datetime.utcnow()

    class Settings:
        name = "resumes"
