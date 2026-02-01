from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1 import auth
from app.core.database import init_db
from contextlib import asynccontextmanager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize database
    await init_db()
    yield
    # Shutdown: Clean up if needed

app = FastAPI(title="SkillBridge AI API", lifespan=lifespan)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
from app.api.v1 import resume, skills, roadmap, interview, readiness
app.include_router(resume.router, prefix="/api/v1/resume", tags=["resume"])
app.include_router(skills.router, prefix="/api/v1/skills", tags=["skills"])
app.include_router(roadmap.router, prefix="/api/v1/roadmap", tags=["roadmap"])
app.include_router(interview.router, prefix="/api/v1/interview", tags=["interview"])
app.include_router(readiness.router, prefix="/api/v1/readiness", tags=["readiness"])

@app.get("/")
async def root():
    return {"message": "Welcome to SkillBridge AI API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
