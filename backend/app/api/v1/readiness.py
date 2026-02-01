from fastapi import APIRouter, Body
from app.services.ai_ready_score import ai_ready_score
from typing import List, Dict, Any

router = APIRouter()

@router.post("/calculate")
async def calculate_readiness(
    gaps: List[Dict[str, Any]] = Body(...), 
    parsed_resume: Dict[str, Any] = Body(...),
    interview_scores: List[float] = Body(default=[])
):
    score = ai_ready_score.calculate_score(gaps, parsed_resume, interview_scores)
    return score
