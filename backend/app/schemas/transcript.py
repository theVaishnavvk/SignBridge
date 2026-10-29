from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from datetime import datetime

class SignClassResponse(BaseModel):
    id: int
    class_name: str
    english_text: str
    description: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)


class ModelVersionResponse(BaseModel):
    id: int
    version_name: str
    model_type: str
    accuracy: Optional[float] = None
    is_active: bool
    model_config = ConfigDict(from_attributes=True)


class PredictionBase(BaseModel):
    predicted_text: str
    confidence_score: float
    sign_class_id: Optional[int] = None
    model_version_id: Optional[int] = None

class PredictionCreate(PredictionBase):
    pass

class PredictionResponse(PredictionBase):
    id: int
    transcript_id: Optional[int] = None
    timestamp: Optional[datetime] = None
    sign_class: Optional[SignClassResponse] = None
    model_version: Optional[ModelVersionResponse] = None
    model_config = ConfigDict(from_attributes=True)


class TranscriptBase(BaseModel):
    speaker: str  # candidate, interviewer, system
    text: str

class TranscriptCreate(TranscriptBase):
    prediction: Optional[PredictionCreate] = None

class TranscriptResponse(TranscriptBase):
    id: int
    interview_id: int
    timestamp: Optional[datetime] = None
    predictions: Optional[List[PredictionResponse]] = []
    model_config = ConfigDict(from_attributes=True)
