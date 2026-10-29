from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional, List
from datetime import datetime

# Profile schemas
class CandidateProfileBase(BaseModel):
    skills: Optional[str] = None
    preferred_mode: Optional[str] = "ISL"
    phone: Optional[str] = None
    education: Optional[str] = None
    resume_url: Optional[str] = None

class CandidateProfileUpdate(CandidateProfileBase):
    pass

class CandidateProfileResponse(CandidateProfileBase):
    id: int
    user_id: int
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


class InterviewerProfileBase(BaseModel):
    organization: str
    designation: str

class InterviewerProfileUpdate(BaseModel):
    organization: Optional[str] = None
    designation: Optional[str] = None

class InterviewerProfileResponse(InterviewerProfileBase):
    id: int
    user_id: int
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


class AdminProfileResponse(BaseModel):
    id: int
    user_id: int
    permissions: str
    created_at: Optional[datetime] = None
    model_config = ConfigDict(from_attributes=True)


# User schemas
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "candidate"  # candidate, interviewer, admin
    
    # Optional profile fields during registration
    skills: Optional[str] = None
    preferred_mode: Optional[str] = "ISL"
    organization: Optional[str] = None
    designation: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str
    user_id: int
    name: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str
    is_active: bool
    created_at: Optional[datetime] = None
    candidate_profile: Optional[CandidateProfileResponse] = None
    interviewer_profile: Optional[InterviewerProfileResponse] = None
    admin_profile: Optional[AdminProfileResponse] = None

    model_config = ConfigDict(from_attributes=True)
