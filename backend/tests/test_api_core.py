import pytest
from datetime import datetime, timezone, timedelta
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.database import Base, get_db
from app.models.user import User, Candidate, Interviewer
from app.models.interview import Interview, Question, InterviewQuestion
from app.models.transcript import SignClass, ModelVersion
from app.core.security import get_password_hash, create_access_token, verify_password
from app.schemas.user import UserCreate, UserLogin
from app.schemas.interview import InterviewCreate, InterviewStatusUpdate, QuestionCreate, CandidateAnswerCreate
from app.schemas.transcript import TranscriptCreate, PredictionCreate

from app.api.auth import register, login, get_me
from app.api.users import list_users, get_user_details, update_candidate_profile, update_interviewer_profile
from app.api.interviews import create_interview, list_interviews, get_interview, update_interview_status, add_question_to_interview, submit_question_response
from app.api.transcripts import get_interview_transcripts, append_transcript_entry, attach_prediction, list_sign_classes, list_model_versions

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

def test_password_hashing_and_verification():
    raw_pwd = "StrongSecurePassword!123"
    hashed = get_password_hash(raw_pwd)
    assert hashed != raw_pwd
    assert verify_password(raw_pwd, hashed) is True
    assert verify_password("WrongPassword", hashed) is False

def test_jwt_token_generation_and_validation():
    token = create_access_token(subject=42, role="candidate")
    assert isinstance(token, str)
    assert len(token) > 20

def test_user_registration_and_login(db_session):
    # 1. Register candidate
    cand_in = UserCreate(
        name="Aarav Gupta",
        email="aarav@example.com",
        password="MyCandidatePassword123",
        role="candidate",
        skills="ISL, Python, React",
        preferred_mode="ISL"
    )
    cand_user = register(cand_in, db_session)
    assert cand_user.id is not None
    assert cand_user.email == "aarav@example.com"
    assert cand_user.candidate_profile is not None
    assert cand_user.candidate_profile.skills == "ISL, Python, React"

    # 2. Register interviewer
    intrv_in = UserCreate(
        name="Rohit Verma",
        email="rohit@techhire.com",
        password="InterviewerPass456",
        role="interviewer",
        organization="TechHire Corp",
        designation="Lead Architect"
    )
    intrv_user = register(intrv_in, db_session)
    assert intrv_user.id is not None
    assert intrv_user.interviewer_profile.organization == "TechHire Corp"

    # 3. Login candidate
    token = login(UserLogin(email="aarav@example.com", password="MyCandidatePassword123"), db_session)
    assert token.access_token is not None
    assert token.role == "candidate"
    assert token.user_id == cand_user.id

    # 4. Auth Me
    me = get_me(current_user=cand_user)
    assert me.email == "aarav@example.com"

def test_interview_lifecycle_and_questions(db_session):
    # Setup users
    cand_in = UserCreate(name="Candidate DHH", email="dhh@test.com", password="pass", role="candidate")
    intrv_in = UserCreate(name="Interviewer Lead", email="lead@test.com", password="pass", role="interviewer")
    cand = register(cand_in, db_session)
    intrv = register(intrv_in, db_session)

    # 1. Interviewer creates interview
    interview_in = InterviewCreate(
        title="Frontend Accessible Engineer Interview",
        scheduled_datetime=datetime.now(timezone.utc) + timedelta(days=2),
        duration_minutes=60,
        candidate_id=cand.candidate_profile.id,
        interviewer_id=intrv.interviewer_profile.id,
        questions=[
            "Introduce yourself and your experience with ISL and React.",
            "Explain how you design accessible web components."
        ]
    )
    interview = create_interview(interview_in, db_session, current_user=intrv)
    assert interview.id is not None
    assert interview.status == "scheduled"
    assert "https://signbridge.app/room/sb-" in interview.meeting_link
    assert len(interview.interview_questions) == 2

    # 2. List interviews
    interviews_cand = list_interviews(db=db_session, current_user=cand)
    assert len(interviews_cand) == 1
    assert interviews_cand[0].id == interview.id

    # 3. Update status to in_progress
    updated = update_interview_status(interview.id, InterviewStatusUpdate(status="in_progress"), db_session, intrv)
    assert updated.status == "in_progress"

    # 4. Add dynamic question during interview
    new_q = add_question_to_interview(
        interview.id,
        QuestionCreate(question_text="How do you handle real-time latency?", category="Technical"),
        db_session,
        current_user=intrv
    )
    assert new_q.id is not None
    assert new_q.question_text == "How do you handle real-time latency?"

    # 5. Candidate submits answer
    resp_result = submit_question_response(
        interview.id,
        CandidateAnswerCreate(question_id=new_q.id, response_text="I optimize buffer queues and use WebSockets."),
        db_session,
        current_user=cand
    )
    assert resp_result["message"] == "Response recorded successfully"

def test_transcripts_and_ai_predictions(db_session):
    # Setup interview
    cand = register(UserCreate(name="C1", email="c1@t.com", password="p", role="candidate"), db_session)
    intrv = register(UserCreate(name="I1", email="i1@t.com", password="p", role="interviewer"), db_session)
    interview = create_interview(
        InterviewCreate(
            title="AI Test Interview",
            scheduled_datetime=datetime.now(timezone.utc),
            candidate_id=cand.candidate_profile.id,
            interviewer_id=intrv.interviewer_profile.id
        ),
        db_session,
        current_user=intrv
    )

    # Setup sign class and model version
    sc = SignClass(class_name="HELLO", english_text="Hello")
    mv = ModelVersion(version_name="v1.0-rf", model_type="MediaPipe-RandomForest", accuracy=0.92)
    db_session.add_all([sc, mv])
    db_session.commit()

    # 1. Interviewer speaks (Speech-to-Text caption)
    t1 = append_transcript_entry(
        interview.id,
        TranscriptCreate(speaker="interviewer", text="Good morning, welcome to SignBridge."),
        db_session,
        current_user=intrv
    )
    assert t1.id is not None
    assert t1.speaker == "interviewer"

    # 2. Candidate signs (MediaPipe ISL Prediction)
    t2 = append_transcript_entry(
        interview.id,
        TranscriptCreate(
            speaker="candidate",
            text="Hello",
            prediction=PredictionCreate(
                predicted_text="Hello",
                confidence_score=0.94,
                sign_class_id=sc.id,
                model_version_id=mv.id
            )
        ),
        db_session,
        current_user=cand
    )
    assert t2.id is not None
    assert len(t2.predictions) == 1
    assert t2.predictions[0].predicted_text == "Hello"
    assert t2.predictions[0].confidence_score == 0.94

    # 3. Retrieve transcripts
    logs = get_interview_transcripts(interview.id, db_session, current_user=cand)
    assert len(logs) == 2
    assert logs[0].speaker == "interviewer"
    assert logs[1].speaker == "candidate"

    # 4. Test vocabulary & models listing
    classes = list_sign_classes(db_session)
    assert len(classes) >= 1
    assert classes[0].class_name == "HELLO"

    models = list_model_versions(db_session)
    assert len(models) >= 1
    assert models[0].model_type == "MediaPipe-RandomForest"
