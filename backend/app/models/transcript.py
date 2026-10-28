from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base

class Transcript(Base):
    __tablename__ = "transcripts"

    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(Integer, ForeignKey("interviews.id", ondelete="CASCADE"), nullable=False)
    speaker = Column(String(50), nullable=False)  # candidate, interviewer, system
    text = Column(Text, nullable=False)
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    interview = relationship("Interview", back_populates="transcripts")
    predictions = relationship("Prediction", back_populates="transcript", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<Transcript id={self.id} speaker='{self.speaker}' text='{self.text[:20]}...'>"


class SignClass(Base):
    __tablename__ = "sign_classes"

    id = Column(Integer, primary_key=True, index=True)
    class_name = Column(String(100), unique=True, index=True, nullable=False)  # e.g. "HELLO", "THANK_YOU"
    english_text = Column(String(255), nullable=False)  # e.g. "Hello", "Thank you"
    description = Column(Text, nullable=True)

    predictions = relationship("Prediction", back_populates="sign_class")

    def __repr__(self):
        return f"<SignClass class_name='{self.class_name}' english_text='{self.english_text}'>"


class ModelVersion(Base):
    __tablename__ = "model_versions"

    id = Column(Integer, primary_key=True, index=True)
    version_name = Column(String(100), unique=True, index=True, nullable=False)  # e.g. "v1.0.0-rf-isolated"
    model_type = Column(String(100), nullable=False)  # e.g. "RandomForest", "MediaPipe-Classifier", "Transformer"
    accuracy = Column(Float, nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    predictions = relationship("Prediction", back_populates="model_version")

    def __repr__(self):
        return f"<ModelVersion version='{self.version_name}' type='{self.model_type}'>"


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    transcript_id = Column(Integer, ForeignKey("transcripts.id", ondelete="CASCADE"), nullable=True)
    sign_class_id = Column(Integer, ForeignKey("sign_classes.id", ondelete="SET NULL"), nullable=True)
    model_version_id = Column(Integer, ForeignKey("model_versions.id", ondelete="SET NULL"), nullable=True)
    predicted_text = Column(String(255), nullable=False)
    confidence_score = Column(Float, nullable=False)  # 0.00 to 1.00
    timestamp = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    transcript = relationship("Transcript", back_populates="predictions")
    sign_class = relationship("SignClass", back_populates="predictions")
    model_version = relationship("ModelVersion", back_populates="predictions")

    def __repr__(self):
        return f"<Prediction text='{self.predicted_text}' confidence={self.confidence_score}>"
