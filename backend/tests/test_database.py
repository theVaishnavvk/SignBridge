import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from datetime import datetime, timezone

from app.core.database import Base
from app.models.user import User, Admin, Candidate, Interviewer
from app.models.interview import Interview, Question, InterviewQuestion, Response
from app.models.transcript import Transcript, Prediction, SignClass, ModelVersion
from app.db.seed import seed_data

# Use in-memory SQLite for high-speed isolated unit testing
TEST_DATABASE_URL = "sqlite:///:memory:"

@pytest.fixture
def db_session():
    engine = create_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})
    Base.metadata.create_all(bind=engine)
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)

def test_models_created(db_session):
    """Verify that all 12 ER entities are properly mapped in metadata."""
    table_names = Base.metadata.tables.keys()
    expected_tables = {
        "users", "admins", "candidates", "interviewers",
        "interviews", "questions", "interview_questions", "responses",
        "transcripts", "predictions", "sign_classes", "model_versions"
    }
    assert expected_tables.issubset(set(table_names)), f"Missing tables: {expected_tables - set(table_names)}"

def test_seed_data(db_session):
    """Verify that seed_data successfully populates vocabulary, users, and interviews."""
    seed_data(db_session)

    # Check users
    users = db_session.query(User).all()
    assert len(users) == 3
    roles = {u.role for u in users}
    assert roles == {"admin", "candidate", "interviewer"}

    # Check candidate profile relationship
    candidate_user = db_session.query(User).filter_by(role="candidate").first()
    assert candidate_user.candidate_profile is not None
    assert candidate_user.candidate_profile.preferred_mode == "ISL"

    # Check interviewer profile relationship
    interviewer_user = db_session.query(User).filter_by(role="interviewer").first()
    assert interviewer_user.interviewer_profile is not None
    assert interviewer_user.interviewer_profile.organization == "TechCorp Inclusivity Labs"

    # Check sign classes (MVP vocabulary)
    sign_classes = db_session.query(SignClass).all()
    assert len(sign_classes) == 10
    class_names = {sc.class_name for sc in sign_classes}
    assert "HELLO" in class_names
    assert "THANK_YOU" in class_names
    assert "YES" in class_names

    # Check model versions
    mv = db_session.query(ModelVersion).filter_by(version_name="v1.0-mediapipe-rf").first()
    assert mv is not None
    assert mv.is_active is True

    # Check scheduled interview and questions
    interview = db_session.query(Interview).first()
    assert interview is not None
    assert interview.status == "scheduled"
    assert len(interview.interview_questions) == 4

def test_cascade_delete_user(db_session):
    """Verify cascading deletes on user profile."""
    user = User(name="Test Candidate", email="tc@example.com", password_hash="hash", role="candidate")
    db_session.add(user)
    db_session.flush()

    candidate = Candidate(user_id=user.id, skills="Python", preferred_mode="ISL")
    db_session.add(candidate)
    db_session.commit()

    cand_id = candidate.id
    # Delete user
    db_session.delete(user)
    db_session.commit()

    # Profile should be deleted by cascade
    assert db_session.query(Candidate).filter_by(id=cand_id).first() is None

def test_transcript_and_prediction(db_session):
    """Verify transcript creation and ML prediction linkage."""
    user_cand = User(name="User Cand", email="c2@example.com", password_hash="h", role="candidate")
    user_intr = User(name="User Intr", email="i2@example.com", password_hash="h", role="interviewer")
    db_session.add_all([user_cand, user_intr])
    db_session.flush()

    cand = Candidate(user_id=user_cand.id)
    intr = Interviewer(user_id=user_intr.id, organization="Org", designation="Lead")
    db_session.add_all([cand, intr])
    db_session.flush()

    interview = Interview(
        candidate_id=cand.id,
        interviewer_id=intr.id,
        title="Mock Interview",
        scheduled_datetime=datetime.now(timezone.utc)
    )
    db_session.add(interview)
    db_session.flush()

    transcript = Transcript(
        interview_id=interview.id,
        speaker="candidate",
        text="Hello, thank you for having me."
    )
    db_session.add(transcript)
    db_session.flush()

    sign_class = SignClass(class_name="HELLO", english_text="Hello")
    model_version = ModelVersion(version_name="v1.0", model_type="MediaPipe-Classifier", accuracy=0.95)
    db_session.add_all([sign_class, model_version])
    db_session.flush()

    prediction = Prediction(
        transcript_id=transcript.id,
        sign_class_id=sign_class.id,
        model_version_id=model_version.id,
        predicted_text="Hello",
        confidence_score=0.96
    )
    db_session.add(prediction)
    db_session.commit()

    # Query back
    saved_pred = db_session.query(Prediction).filter_by(id=prediction.id).first()
    assert saved_pred.predicted_text == "Hello"
    assert saved_pred.confidence_score == 0.96
    assert saved_pred.sign_class.class_name == "HELLO"
    assert saved_pred.model_version.version_name == "v1.0"
    assert saved_pred.transcript.speaker == "candidate"
