from datetime import datetime, timezone, timedelta
from sqlalchemy.orm import Session
from app.core.database import SessionLocal, init_db
from app.models.user import User, Admin, Candidate, Interviewer
from app.models.interview import Interview, Question, InterviewQuestion
from app.models.transcript import SignClass, ModelVersion

def seed_data(db: Session):
    """Populates initial seed data for SignBridge MVP."""
    
    # 1. Sign Classes (MVP Supported ISL Vocabulary)
    isl_vocabulary = [
        {"class_name": "HELLO", "english_text": "Hello", "description": "Open hand waving or moving outwards from forehead"},
        {"class_name": "THANK_YOU", "english_text": "Thank you", "description": "Flat hand moving forward from chin"},
        {"class_name": "YES", "english_text": "Yes", "description": "Fist nodding up and down"},
        {"class_name": "NO", "english_text": "No", "description": "Index, middle finger snap to thumb"},
        {"class_name": "PLEASE", "english_text": "Please", "description": "Flat hand circular motion over chest"},
        {"class_name": "GOOD_MORNING", "english_text": "Good morning", "description": "Good gesture followed by sun rising gesture"},
        {"class_name": "MY_NAME_IS", "english_text": "My name is", "description": "Chest touch followed by name sign"},
        {"class_name": "HELP", "english_text": "Help", "description": "Thumbs up on flat palm lifting upward"},
        {"class_name": "NICE_TO_MEET_YOU", "english_text": "Nice to meet you", "description": "Two index fingers meeting together"},
        {"class_name": "READY", "english_text": "I am ready", "description": "Both hands R-shape moving outward"}
    ]

    for item in isl_vocabulary:
        existing = db.query(SignClass).filter_by(class_name=item["class_name"]).first()
        if not existing:
            db.add(SignClass(**item))

    # 2. Model Versions
    model_version = db.query(ModelVersion).filter_by(version_name="v1.0-mediapipe-rf").first()
    if not model_version:
        model_version = ModelVersion(
            version_name="v1.0-mediapipe-rf",
            model_type="MediaPipe+RandomForest",
            accuracy=0.915,
            is_active=True
        )
        db.add(model_version)

    # 3. Questions Bank
    default_questions = [
        {"question_text": "Could you please introduce yourself and your background?", "category": "Introduction"},
        {"question_text": "Can you describe a challenging project you worked on recently?", "category": "Experience"},
        {"question_text": "What are your core strengths and technical skills?", "category": "Technical"},
        {"question_text": "Do you have any questions for us about the role or company?", "category": "General"}
    ]

    saved_questions = []
    for q_data in default_questions:
        q = db.query(Question).filter_by(question_text=q_data["question_text"]).first()
        if not q:
            q = Question(**q_data)
            db.add(q)
            db.flush()
        saved_questions.append(q)

    # 4. Users (Admin, Candidate, Interviewer)
    # Admin User
    admin_user = db.query(User).filter_by(email="admin@signbridge.org").first()
    if not admin_user:
        admin_user = User(
            name="System Admin",
            email="admin@signbridge.org",
            password_hash="$2b$12$eX4mp13H4shP455w0rdF0rD3v0n1ySignBridgeAdm1n",  # dummy hashed
            role="admin",
            is_active=True
        )
        db.add(admin_user)
        db.flush()
        admin_profile = Admin(user_id=admin_user.id, permissions="superadmin")
        db.add(admin_profile)

    # Candidate User (DHH)
    candidate_user = db.query(User).filter_by(email="candidate@example.com").first()
    if not candidate_user:
        candidate_user = User(
            name="Rahul Sharma",
            email="candidate@example.com",
            password_hash="$2b$12$eX4mp13H4shP455w0rdF0rD3v0n1ySignBridgeCand1d",
            role="candidate",
            is_active=True
        )
        db.add(candidate_user)
        db.flush()
        candidate_profile = Candidate(
            user_id=candidate_user.id,
            skills="Python, React, Machine Learning, Data Structures",
            preferred_mode="ISL",
            phone="+91 98765 43210",
            education="B.Tech Computer Science"
        )
        db.add(candidate_profile)
        db.flush()
    else:
        candidate_profile = candidate_user.candidate_profile

    # Interviewer User
    interviewer_user = db.query(User).filter_by(email="interviewer@techcorp.com").first()
    if not interviewer_user:
        interviewer_user = User(
            name="Dr. Priya Menon",
            email="interviewer@techcorp.com",
            password_hash="$2b$12$eX4mp13H4shP455w0rdF0rD3v0n1ySignBridgeInt3rv",
            role="interviewer",
            is_active=True
        )
        db.add(interviewer_user)
        db.flush()
        interviewer_profile = Interviewer(
            user_id=interviewer_user.id,
            organization="TechCorp Inclusivity Labs",
            designation="Engineering Director"
        )
        db.add(interviewer_profile)
        db.flush()
    else:
        interviewer_profile = interviewer_user.interviewer_profile

    # 5. Sample Interview
    existing_interview = db.query(Interview).filter_by(title="Software Engineer - Technical Interview").first()
    if not existing_interview and candidate_profile and interviewer_profile:
        interview = Interview(
            candidate_id=candidate_profile.id,
            interviewer_id=interviewer_profile.id,
            title="Software Engineer - Technical Interview",
            scheduled_datetime=datetime.now(timezone.utc) + timedelta(days=1),
            duration_minutes=45,
            status="scheduled",
            meeting_link="https://signbridge.app/room/sb-demo-room-01"
        )
        db.add(interview)
        db.flush()

        # Link questions
        for idx, q in enumerate(saved_questions, start=1):
            iq = InterviewQuestion(interview_id=interview.id, question_id=q.id, sequence_no=idx)
            db.add(iq)

    db.commit()
    print("Database seed completed successfully.")

if __name__ == "__main__":
    init_db()
    with SessionLocal() as session:
        seed_data(session)
