from fastapi import APIRouter, HTTPException, Body
from app.services.ai_navigator import ai_navigator
from typing import List, Dict, Any

router = APIRouter()

@router.post("/generate")
async def generate_roadmap(target_role: str = Body(...), gap_analysis: List[Dict[str, Any]] = Body(...)):
    try:
        roadmap = await ai_navigator.generate_roadmap(target_role, gap_analysis)
        return {"target_role": target_role, "steps": roadmap}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
