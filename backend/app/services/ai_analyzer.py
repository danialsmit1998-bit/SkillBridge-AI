from typing import List, Dict, Any
from app.models.skill import Skill

class AIAnalyzer:
    @staticmethod
    async def analyze_skill_gap(user_skills: List[str], target_role: str) -> List[Dict[str, Any]]:
        # In a real implementation, we would use LLM to define required skills for the role
        # and compare them with user_skills.
        
        required_skills = {
            "Senior Product Designer": [
                {"name": "UI Design Patterns", "category": "Design", "target_level": 5},
                {"name": "Advanced Prototyping", "category": "Technical", "target_level": 5},
                {"name": "User Research Analysis", "category": "Strategy", "target_level": 4},
                {"name": "System Architecture", "category": "Technical", "target_level": 4},
                {"name": "Leadership", "category": "Soft Skills", "target_level": 4},
            ]
        }.get(target_role, [])

        analysis_results = []
        for req in required_skills:
            current_level = 3 if req["name"] in user_skills else 1 # Simple mock logic
            gap = req["target_level"] - current_level
            priority = "High" if gap >= 3 else "Medium" if gap >= 2 else "Low"
            
            analysis_results.append({
                "skill_name": req["name"],
                "category": req["category"],
                "current_level": current_level,
                "target_level": req["target_level"],
                "priority": priority,
                "gap": gap
            })
            
        return analysis_results

ai_analyzer = AIAnalyzer()
