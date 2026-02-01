from fastapi import APIRouter, HTTPException
from app.services.ai_analyzer import ai_analyzer
from app.models.skill import Skill
from typing import List, Dict, Any

router = APIRouter()

@router.get("/analysis/{target_role}")
async def get_skill_gap(target_role: str, user_skills: str):
    # user_skills should be a comma-separated string for simplicity in GET
    skills_list = [s.strip() for s in user_skills.split(",")]
    
    try:
        gaps = await ai_analyzer.analyze_skill_gap(skills_list, target_role)
        return {"target_role": target_role, "gaps": gaps}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
