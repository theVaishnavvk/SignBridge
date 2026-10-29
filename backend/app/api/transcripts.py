from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.database import get_db
from app.core.security import get_current_user
from app.models.user import User
from app.models.interview import Interview
from app.models.transcript import Transcript, Prediction, SignClass, ModelVersion
from app.schemas.transcript import (
    TranscriptCreate, TranscriptResponse,
    PredictionCreate, PredictionResponse,
    SignClassResponse, ModelVersionResponse
)

router = APIRouter(tags=["Transcript & AI Predictions"])

@router.get("/interviews/{interview_id}/transcripts", response_model=List[TranscriptResponse])
def get_interview_transcripts(
    interview_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """FR-09 Transcript: Retrieve timestamped chronological transcript log for an interview."""
    interview = db.query(Interview).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found.")

    transcripts = (
        db.query(Transcript)
        .filter(Transcript.interview_id == interview_id)
        .order_by(Transcript.timestamp.asc())
        .all()
    )
    return transcripts

@router.post("/interviews/{interview_id}/transcripts", response_model=TranscriptResponse, status_code=status.HTTP_201_CREATED)
def append_transcript_entry(
    interview_id: int,
    entry: TranscriptCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """FR-09 & FR-10: Record speech-to-text or ISL translated transcript entry with optional AI prediction and confidence score."""
    interview = db.query(Interview).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found.")

    transcript = Transcript(
        interview_id=interview.id,
        speaker=entry.speaker,
        text=entry.text
    )
    db.add(transcript)
    db.flush()

    # If accompanied by an ISL AI prediction with confidence
    if entry.prediction:
        pred_data = entry.prediction
        prediction = Prediction(
            transcript_id=transcript.id,
            sign_class_id=pred_data.sign_class_id,
            model_version_id=pred_data.model_version_id,
            predicted_text=pred_data.predicted_text,
            confidence_score=pred_data.confidence_score
        )
        db.add(prediction)

    db.commit()
    db.refresh(transcript)
    return transcript

@router.post("/transcripts/{transcript_id}/predictions", response_model=PredictionResponse, status_code=status.HTTP_201_CREATED)
def attach_prediction(
    transcript_id: int,
    prediction_in: PredictionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """FR-10 Confidence indicator: Attach AI recognition output with confidence percentage to a transcript line."""
    transcript = db.query(Transcript).filter(Transcript.id == transcript_id).first()
    if not transcript:
        raise HTTPException(status_code=404, detail="Transcript entry not found.")

    prediction = Prediction(
        transcript_id=transcript.id,
        sign_class_id=prediction_in.sign_class_id,
        model_version_id=prediction_in.model_version_id,
        predicted_text=prediction_in.predicted_text,
        confidence_score=prediction_in.confidence_score
    )
    db.add(prediction)
    db.commit()
    db.refresh(prediction)
    return prediction

@router.get("/sign-classes", response_model=List[SignClassResponse])
def list_sign_classes(db: Session = Depends(get_db)):
    """List all supported ISL vocabulary sign classes."""
    return db.query(SignClass).all()

@router.get("/model-versions", response_model=List[ModelVersionResponse])
def list_model_versions(db: Session = Depends(get_db)):
    """List registered AI model versions."""
    return db.query(ModelVersion).all()
