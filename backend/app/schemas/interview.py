from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime
from app.schemas.user import CandidateProfileResponse, InterviewerProfileResponse

class QuestionBase(BaseModel):
    question_text: str
    category: Optional[str] = "General"

class QuestionCreate(QuestionBase):
    pass

class QuestionResponse(QuestionBase):
    id: int
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


class InterviewQuestionDetail(BaseModel):
    sequence_no: int
    question: QuestionResponse
    model_config = ConfigDict(from_attributes=True)


class InterviewResponseAnswer(BaseModel):
    id: int
    question_id: int
    response_text: str
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


class InterviewBase(BaseModel):
    title: str
    scheduled_datetime: datetime
    duration_minutes: Optional[int] = 45
    candidate_id: Optional[int] = None
    interviewer_id: Optional[int] = None

class InterviewCreate(InterviewBase):
    questions: Optional[List[str]] = []  # List of question texts or categories

class InterviewStatusUpdate(BaseModel):
    status: str  # scheduled, in_progress, completed, cancelled

class InterviewResponse(BaseModel):
    id: int
    title: str
    scheduled_datetime: datetime
    duration_minutes: int
    status: str
    meeting_link: Optional[str] = None
    candidate_id: Optional[int] = None
    interviewer_id: Optional[int] = None
    created_at: Optional[datetime] = None
    interview_questions: Optional[List[InterviewQuestionDetail]] = []

    model_config = ConfigDict(from_attributes=True)


class CandidateAnswerCreate(BaseModel):
    question_id: int
    response_text: str
