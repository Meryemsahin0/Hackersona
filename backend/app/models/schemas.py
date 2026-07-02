from pydantic import BaseModel
from typing import List

class QuizAnswers(BaseModel):
    answers: List[int]

class PersonaAnalysisRequest(BaseModel):
    user_id: str
    quiz_answers: QuizAnswers

class PersonaResult(BaseModel):
    user_id: str
    archetype: str
    level: int
    aura: str
    avatar_url: str
    status: str