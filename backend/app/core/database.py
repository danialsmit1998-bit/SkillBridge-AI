from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from app.core.config import settings
from app.models.user import User
from app.models.resume import Resume
from app.models.skill import Skill
from app.models.roadmap import Roadmap
from app.models.interview import Interview

async def init_db():
    client = AsyncIOMotorClient(settings.MONGODB_URI)
    database = client[settings.DATABASE_NAME]
    
    await init_beanie(
        database=database,
        document_models=[
            User,
            Resume,
            Skill,
            Roadmap,
            Interview
        ]
    )
