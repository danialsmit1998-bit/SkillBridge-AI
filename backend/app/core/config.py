from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional

class Settings(BaseSettings):
    # MongoDB settings
    MONGODB_URI: str
    DATABASE_NAME: str

    # Auth settings
    JWT_SECRET: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    ALGORITHM: str = "HS256"

    # AI settings
    OPENAI_API_KEY: Optional[str] = None

    # App settings
    DEBUG: bool = True
    PORT: int = 8000

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
