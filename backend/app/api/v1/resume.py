from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from app.api.v1.auth import TokenData
from app.services.ai_parser import ai_parser
from app.models.resume import Resume
from app.models.user import User
import shutil
import os

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    # In a real app, we would get the current user from the token.
    # For now, we use a placeholder user or ask the user to login.
    
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        parsed_data = await ai_parser.parse_resume(file_path)
        
        # Save to DB (Placeholder user ID for now)
        # In actual implementation: current_user = await get_current_user(...)
        
        return {
            "filename": file.filename,
            "parsed_data": parsed_data,
            "message": "Resume uploaded and parsed successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
