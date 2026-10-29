from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid

from app.core.database import get_db
from app.core.security import get_current_user, require_role
from app.models.user import User, Candidate, Interviewer
from app.models.interview import Interview, Question, InterviewQuestion, Response
from app.schemas.interview import (
    InterviewCreate, InterviewResponse, InterviewStatusUpdate,
    QuestionCreate, QuestionResponse, CandidateAnswerCreate
)

router = APIRouter(prefix="/interviews", tags=["Interview Management"])

@router.post("", response_model=InterviewResponse, status_code=status.HTTP_201_CREATED)
def create_interview(
    interview_in: InterviewCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["interviewer", "admin"]))
):
    """FR-04: Interview Creation: Interviewer schedules a new interview with candidate and questions."""
    # If interviewer_id is not provided and caller is interviewer, default to their profile id
    interviewer_id = interview_in.interviewer_id
    if not interviewer_id and current_user.role == "interviewer":
        if current_user.interviewer_profile:
            interviewer_id = current_user.interviewer_profile.id

    # Verify candidate exists if provided
    if interview_in.candidate_id:
        cand = db.query(Candidate).filter(Candidate.id == interview_in.candidate_id).first()
        if not cand:
            raise HTTPException(status_code=400, detail="Candidate with provided ID does not exist.")

    # Create meeting room link
    meeting_link = f"https://signbridge.app/room/sb-{uuid.uuid4().hex[:8]}"

    interview = Interview(
        title=interview_in.title,
        scheduled_datetime=interview_in.scheduled_datetime,
        duration_minutes=interview_in.duration_minutes or 45,
        candidate_id=interview_in.candidate_id,
        interviewer_id=interviewer_id,
        status="scheduled",
        meeting_link=meeting_link
    )
    db.add(interview)
    db.flush()

    # FR-05: Attach interview questions
    if interview_in.questions:
        for idx, q_text in enumerate(interview_in.questions, start=1):
            # Check or create question
            q = db.query(Question).filter(Question.question_text == q_text).first()
            if not q:
                q = Question(question_text=q_text, category="Interview")
                db.add(q)
                db.flush()
            iq = InterviewQuestion(interview_id=interview.id, question_id=q.id, sequence_no=idx)
            db.add(iq)

    db.commit()
    db.refresh(interview)
    return interview

@router.get("", response_model=List[InterviewResponse])
def list_interviews(
    status: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """List interviews accessible to current user."""
    query = db.query(Interview)

    # Filter based on role unless admin
    if current_user.role == "candidate" and current_user.candidate_profile:
        query = query.filter(Interview.candidate_id == current_user.candidate_profile.id)
    elif current_user.role == "interviewer" and current_user.interviewer_profile:
        query = query.filter(Interview.interviewer_id == current_user.interviewer_profile.id)

    if status:
        query = query.filter(Interview.status == status.lower())

    return query.order_by(Interview.scheduled_datetime.desc()).all()

@router.get("/{interview_id}", response_model=InterviewResponse)
def get_interview(
    interview_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Retrieve interview details and questions."""
    interview = db.query(Interview).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found.")
    return interview

@router.put("/{interview_id}/status", response_model=InterviewResponse)
def update_interview_status(
    interview_id: int,
    status_update: InterviewStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update interview state: scheduled, in_progress, completed, cancelled."""
    interview = db.query(Interview).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found.")

    valid_statuses = ["scheduled", "in_progress", "completed", "cancelled"]
    if status_update.status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {valid_statuses}")

    interview.status = status_update.status
    db.commit()
    db.refresh(interview)
    return interview

@router.post("/{interview_id}/questions", response_model=QuestionResponse)
def add_question_to_interview(
    interview_id: int,
    question_in: QuestionCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["interviewer", "admin"]))
):
    """FR-05: Interviewer adds free-text question to an ongoing or scheduled interview."""
    interview = db.query(Interview).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found.")

    # Create question
    q = Question(question_text=question_in.question_text, category=question_in.category or "General")
    db.add(q)
    db.flush()

    # Determine next sequence_no
    existing_count = db.query(InterviewQuestion).filter(InterviewQuestion.interview_id == interview.id).count()
    iq = InterviewQuestion(interview_id=interview.id, question_id=q.id, sequence_no=existing_count + 1)
    db.add(iq)

    db.commit()
    db.refresh(q)
    return q

@router.post("/{interview_id}/responses", status_code=status.HTTP_201_CREATED)
def submit_question_response(
    interview_id: int,
    answer_in: CandidateAnswerCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Record candidate response to an interview question."""
    interview = db.query(Interview).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found.")

    resp = Response(
        interview_id=interview.id,
        question_id=answer_in.question_id,
        response_text=answer_in.response_text
    )
    db.add(resp)
    db.commit()
    return {"message": "Response recorded successfully", "response_id": resp.id}
