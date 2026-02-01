from beanie import Document, Link
from app.models.user import User
from typing import List, Dict, Any, Optional
from datetime import datetime

class InterviewQuestion(Document):
    question: str
    category: str
    ideal_answer: str

class Interview(Document):
    user: Link[User]
    role: str
    session_data: List[Dict[str, Any]] = [] # [{question, answer, feedback, score}]
    overall_score: Optional[float] = None
    created_at: datetime = datetime.utcnow()

    class Settings:
        name = "interviews"
