from typing import List, Dict, Any

class AIReadyScore:
    @staticmethod
    def calculate_score(gaps: List[Dict[str, Any]], parsed_resume: Dict[str, Any], interview_scores: List[float] = []) -> Dict[str, Any]:
        # Simple weighted logic
        # Gaps weight: 40%, Resume weight: 30%, Interview weight: 30%
        
        # Skill gaps score (1 - average gap percentage)
        avg_gap = 0
        if gaps:
            avg_gap = sum([g["gap"] / g["target_level"] for g in gaps]) / len(gaps)
        skill_score = (1 - avg_gap) * 100
        
        # Resume score (ATS mock)
        resume_score = 85.0 # Mock value
        
        # Interview score
        interview_score = sum(interview_scores) / len(interview_scores) if interview_scores else 0
        
        overall = (skill_score * 0.4) + (resume_score * 0.3) + (interview_score * 0.3) if interview_scores else (skill_score * 0.6) + (resume_score * 0.4)
        
        return {
            "overall_score": round(overall, 1),
            "skill_score": round(skill_score, 1),
            "resume_score": resume_score,
            "interview_score": round(interview_score, 1)
        }

ai_ready_score = AIReadyScore()
