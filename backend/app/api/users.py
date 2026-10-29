from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional

from app.core.database import get_db
from app.core.security import get_current_user, require_role
from app.models.user import User, Candidate, Interviewer
from app.schemas.user import (
    UserResponse,
    CandidateProfileResponse, CandidateProfileUpdate,
    InterviewerProfileResponse, InterviewerProfileUpdate
)

router = APIRouter(prefix="/users", tags=["User Management"])

@router.get("", response_model=List[UserResponse])
def list_users(
    role: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Retrieve users list, optionally filtered by role."""
    query = db.query(User).filter(User.is_active == True)
    if role:
        query = query.filter(User.role == role.lower())
    return query.all()

@router.get("/candidates", response_model=List[CandidateProfileResponse])
def list_candidates(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Retrieve all candidate profiles."""
    return db.query(Candidate).all()

@router.get("/interviewers", response_model=List[InterviewerProfileResponse])
def list_interviewers(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Retrieve all interviewer profiles."""
    return db.query(Interviewer).all()

@router.get("/{user_id}", response_model=UserResponse)
def get_user_details(
    user_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get detailed profile for a specific user."""
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.put("/{user_id}/candidate-profile", response_model=CandidateProfileResponse)
def update_candidate_profile(
    user_id: int,
    profile_in: CandidateProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """FR-03 Candidate profile: Update candidate profile info."""
    # Only allow the user themselves or an admin to update
    if current_user.id != user_id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to update this profile.")

    cand = db.query(Candidate).filter(Candidate.user_id == user_id).first()
    if not cand:
        raise HTTPException(status_code=404, detail="Candidate profile not found.")

    update_data = profile_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(cand, field, value)

    db.commit()
    db.refresh(cand)
    return cand

@router.put("/{user_id}/interviewer-profile", response_model=InterviewerProfileResponse)
def update_interviewer_profile(
    user_id: int,
    profile_in: InterviewerProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update interviewer profile details."""
    if current_user.id != user_id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to update this profile.")

    intr = db.query(Interviewer).filter(Interviewer.user_id == user_id).first()
    if not intr:
        raise HTTPException(status_code=404, detail="Interviewer profile not found.")

    update_data = profile_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(intr, field, value)

    db.commit()
    db.refresh(intr)
    return intr
