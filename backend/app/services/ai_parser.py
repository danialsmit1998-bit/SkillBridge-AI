import os
from typing import Dict, Any
import docx
import pdftotext
from app.core.config import settings

class AIParser:
    @staticmethod
    def extract_text_from_pdf(file_path: str) -> str:
        with open(file_path, "rb") as f:
            pdf = pdftotext.PDF(f)
            return "\n\n".join(pdf)

    @staticmethod
    def extract_text_from_docx(file_path: str) -> str:
        doc = docx.Document(file_path)
        return "\n".join([para.text for para in doc.paragraphs])

    @staticmethod
    async def parse_resume(file_path: str) -> Dict[str, Any]:
        extension = os.path.splitext(file_path)[1].lower()
        if extension == ".pdf":
            text = AIParser.extract_text_from_pdf(file_path)
        elif extension == ".docx":
            text = AIParser.extract_text_from_docx(file_path)
        else:
            raise ValueError("Unsupported file format")

        # In a real implementation, we would call OpenAI API here.
        # For now, we simulate the parsing with a mock result.
        # prompt = f"Parse the following resume text into JSON: {text}"
        
        mock_parsed_data = {
            "personal_info": {
                "name": "Jane Doe",
                "email": "jane@example.com",
                "skills": ["Python", "JavaScript", "React", "FastAPI"]
            },
            "experience": [
                {"role": "Software Engineer", "company": "Tech Corp", "years": 3}
            ],
            "education": [
                {"degree": "B.S. Computer Science", "school": "State University"}
            ]
        }
        
        return mock_parsed_data

ai_parser = AIParser()
