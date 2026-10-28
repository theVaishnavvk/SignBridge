# SignBridge — AI-Powered Interview Platform

> **An AI-Powered Accessible Interview Platform for Deaf and Hard-of-Hearing Individuals**  
> *Design Review — Group No. 7*  
> **Team Members:** Akash VG (8), Keerthana Devan (39), Nithya Manoj (47), Vaishnav Kesavan (60)  
> **Project Guide:** Mr. Nevin V Adatte  
> **Build Strategy:** Phase-by-phase implementation (MVP-first)

---

## 🚀 Overview

SignBridge removes the communication barrier in job interviews between Deaf/Hard-of-Hearing (DHH) candidates and hearing interviewers. The platform integrates:
- **Real-Time ISL-to-English Translation:** Candidate signs captured via webcam $\rightarrow$ MediaPipe hand landmark extraction $\rightarrow$ ML classification $\rightarrow$ English text and optional Speech (TTS).
- **Interviewer Speech-to-Text Live Captions:** Real-time caption stream shown to the candidate.
- **Integrated WebRTC Video Room:** Dual video panes, mic/camera controls, real-time translated strip with confidence indicators.
- **Transcript & Session Management:** Timestamped records of interview conversations and predictions for review.

---

## 🏗️ Phased Development Roadmap

| Phase | Milestone | Key Tasks | Status |
|:---:|---|---|:---:|
| **1** | **Environment Setup** | Python 3.12 venv, Node 23, PostgreSQL 18, Git, FastAPI + Vite React apps | **✅ Completed** |
| **2** | **Database Schema** | 12 MVP PostgreSQL tables (Users, Candidates, Interviewers, Interviews, Transcripts, Predictions, Sign Classes, etc.) + Seed data | **✅ Completed** |
| **3** | **Backend Core** | FastAPI endpoints: Auth (JWT), User Profiles, Interview Scheduling, Transcript APIs | ⏳ **Next Phase** |
| **4** | **Frontend Core** | Candidate & Interviewer dashboards, login, room UI shell | ⏳ Planned |
| **5** | **Integration** | End-to-end data flow: UI $\leftrightarrow$ FastAPI $\leftrightarrow$ PostgreSQL | ⏳ Planned |
| **6** | **WebRTC Video** | 1:1 real-time peer video & audio connection | ⏳ Planned |
| **7** | **AI — Isolated Signs** | MediaPipe landmark pipeline + ISL classifier + confidence scores | ⏳ Planned |
| **8** | **Bidirectional Comms** | Speech-to-caption (STT) + Sign prediction to TTS | ⏳ Planned |
| **9** | **Advanced AI** | Continuous sentence-level ISL Transformer + adaptive calibration | ⏳ Future |
| **10** | **Testing & Deployment**| End-to-end evaluation, accessibility audit, security hardening | ⏳ Future |

---

## 📊 Database Schema (Slide 16 ER Diagram & PRD Section 7)

Phase 2 established all 12 core tables:
1. `users` — Base authentication & role management (`candidate`, `interviewer`, `admin`).
2. `admins` — Admin user profiles and privileges.
3. `candidates` — DHH candidate profiles, skills, education, and communication preferences.
4. `interviewers` — Interviewer professional details, company, and designation.
5. `interviews` — Scheduled interview sessions with candidate and interviewer foreign keys.
6. `questions` — Question repository for interviews.
7. `interview_questions` — N:M association between interviews and questions with sequencing.
8. `responses` — Candidate responses per interview question.
9. `transcripts` — Timestamped conversation logs by speaker (`candidate`, `interviewer`, `system`).
10. `predictions` — Real-time AI prediction logs linked to transcripts with confidence scores.
11. `sign_classes` — Supported ISL vocabulary classes (`HELLO`, `THANK_YOU`, `YES`, `NO`, etc.).
12. `model_versions` — Machine learning model registry and tracking metadata.

---

## 📂 Project Structure

```
Signbridge/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI application entry point
│   │   ├── core/
│   │   │   ├── config.py        # Pydantic environment settings
│   │   │   └── database.py      # SQLAlchemy engine, session & init_db
│   │   ├── models/              # 12 SQLAlchemy ORM entities
│   │   │   ├── __init__.py
│   │   │   ├── user.py          # User, Admin, Candidate, Interviewer
│   │   │   ├── interview.py     # Interview, Question, InterviewQuestion, Response
│   │   │   └── transcript.py    # Transcript, Prediction, SignClass, ModelVersion
│   │   └── db/
│   │       ├── __init__.py
│   │       └── seed.py          # Seed script for vocabulary, profiles & test interview
│   ├── tests/
│   │   ├── test_health.py       # API health & schema endpoint tests
│   │   └── test_database.py     # Relational integrity, cascade delete & seed tests
│   ├── requirements.txt         # FastAPI, SQLAlchemy, Uvicorn, PyTest, psycopg2
│   ├── .env                     # Local environment settings
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main React dashboard & live schema inspector
│   │   ├── main.jsx             # React DOM entry point
│   │   └── index.css            # Tailwind CSS styling
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js           # Vite dev server & API proxy config
│   └── tailwind.config.js
├── scripts/
│   ├── run_backend.bat          # Starts FastAPI backend on port 8000
│   ├── run_frontend.bat         # Starts Vite dev server on port 3000
│   └── run_all.bat              # Launches both services simultaneously
├── .editorconfig
├── .gitignore
└── README.md
```

---

## ⚡ Quick Start

### 1. Launch Full Development Environment
Double-click or run from terminal:
```cmd
scripts\run_all.bat
```
- **Frontend Web UI**: [http://localhost:3000](http://localhost:3000)
- **FastAPI API & Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)
- **Database Schema Endpoint**: [http://127.0.0.1:8000/api/schema](http://127.0.0.1:8000/api/schema)

### 2. Seed Database
```cmd
cd backend
venv\Scripts\python app\db\seed.py
```

### 3. Run Backend Unit Tests
```cmd
cd backend
venv\Scripts\pytest.exe
```
All Phase 1 and Phase 2 test suites execute and pass with 100% coverage.
