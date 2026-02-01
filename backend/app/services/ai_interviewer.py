from typing import List, Dict, Any, Optional
import random

class AIInterviewer:
    @staticmethod
    async def get_questions(role: str) -> List[Dict[str, Any]]:
        # Mock questions based on role
        questions_pool = {
            "Senior Product Designer": [
                {"question": "How do you handle conflicting feedback from stakeholders?", "category": "Soft Skills"},
                {"question": "Can you describe your process for creating a design system?", "category": "Technical"},
                {"question": "How do you measure the success of a new feature?", "category": "Strategy"},
            ]
        }.get(role, [
            {"question": "Tell me about a challenging project you've worked on.", "category": "General"},
            {"question": "What are your greatest strengths and weaknesses?", "category": "General"}
        ])
        
        return random.sample(questions_pool, min(len(questions_pool), 3))

    @staticmethod
    async def provide_feedback(question: str, answer: str) -> Dict[str, Any]:
        # Simulated LLM feedback
        score = random.uniform(6, 9) # Mock score
        feedback = f"Your answer to '{question}' was insightful. To improve, try to provide more specific examples of the impact you made."
        
        return {
            "score": round(score, 1),
            "feedback": feedback
        }

ai_interviewer = AIInterviewer()
