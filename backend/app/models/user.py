from beanie import Document, Indexed
from pydantic import EmailStr
from typing import Optional, List
from datetime import datetime

class User(Document):
    email: Indexed(EmailStr, unique=True)
    hashed_password: str
    full_name: str
    target_role: Optional[str] = None
    onboarded: bool = False
    created_at: datetime = datetime.utcnow()

    class Settings:
        name = "users"
