from fastapi import APIRouter, HTTPException, Body
from app.services.ai_interviewer import ai_interviewer
from typing import List, Dict, Any

router = APIRouter()

@router.get("/questions")
async def get_interview_questions(role: str):
    try:
        questions = await ai_interviewer.get_questions(role)
        return {"role": role, "questions": questions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/feedback")
async def get_interview_feedback(question: str = Body(...), answer: str = Body(...)):
    try:
        feedback = await ai_interviewer.provide_feedback(question, answer)
        return feedback
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
