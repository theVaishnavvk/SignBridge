from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base

class Interview(Base):
    __tablename__ = "interviews"

    id = Column(Integer, primary_key=True, index=True)
    candidate_id = Column(Integer, ForeignKey("candidates.id", ondelete="SET NULL"), nullable=True)
    interviewer_id = Column(Integer, ForeignKey("interviewers.id", ondelete="SET NULL"), nullable=True)
    title = Column(String(255), nullable=False)
    scheduled_datetime = Column(DateTime(timezone=True), nullable=False)
    duration_minutes = Column(Integer, default=45)
    status = Column(String(50), default="scheduled")  # scheduled, in_progress, completed, cancelled
    meeting_link = Column(String(255), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    candidate = relationship("Candidate", back_populates="interviews")
    interviewer = relationship("Interviewer", back_populates="interviews")
    interview_questions = relationship("InterviewQuestion", back_populates="interview", cascade="all, delete-orphan")
    transcripts = relationship("Transcript", back_populates="interview", cascade="all, delete-orphan")
    responses = relationship("Response", back_populates="interview", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Interview id={self.id} title='{self.title}' status='{self.status}'>"


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True)
    question_text = Column(Text, nullable=False)
    category = Column(String(100), default="General")  # Technical, Behavioral, Introduction
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    interview_questions = relationship("InterviewQuestion", back_populates="question")
    responses = relationship("Response", back_populates="question")


class InterviewQuestion(Base):
    __tablename__ = "interview_questions"

    interview_id = Column(Integer, ForeignKey("interviews.id", ondelete="CASCADE"), primary_key=True)
    question_id = Column(Integer, ForeignKey("questions.id", ondelete="CASCADE"), primary_key=True)
    sequence_no = Column(Integer, default=1)

    interview = relationship("Interview", back_populates="interview_questions")
    question = relationship("Question", back_populates="interview_questions")


class Response(Base):
    __tablename__ = "responses"

    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(Integer, ForeignKey("interviews.id", ondelete="CASCADE"), nullable=False)
    question_id = Column(Integer, ForeignKey("questions.id", ondelete="CASCADE"), nullable=False)
    response_text = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    interview = relationship("Interview", back_populates="responses")
    question = relationship("Question", back_populates="responses")
