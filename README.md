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
| **3** | **Backend Core** | FastAPI endpoints: Auth (JWT + Bcrypt), User Profiles, Interview Scheduling, Transcript APIs | **✅ Completed** |
| **4** | **Frontend Core** | Candidate & Interviewer dashboards, login, room UI shell | ⏳ **Next Phase** |
| **5** | **Integration** | End-to-end data flow: UI $\leftrightarrow$ FastAPI $\leftrightarrow$ PostgreSQL | ⏳ Planned |
| **6** | **WebRTC Video** | 1:1 real-time peer video & audio connection | ⏳ Planned |
| **7** | **AI — Isolated Signs** | MediaPipe landmark pipeline + ISL classifier + confidence scores | ⏳ Planned |
| **8** | **Bidirectional Comms** | Speech-to-caption (STT) + Sign prediction to TTS | ⏳ Planned |
| **9** | **Advanced AI** | Continuous sentence-level ISL Transformer + adaptive calibration | ⏳ Future |
| **10** | **Testing & Deployment**| End-to-end evaluation, accessibility audit, security hardening | ⏳ Future |

---

## 🔌 Phase 3 Core API Endpoints

### Authentication & Profiles (`/api/auth`, `/api/users`)
- `POST /api/auth/register` — Registers candidate, interviewer, or admin with hashed passwords and linked role profile.
- `POST /api/auth/login` — Verifies credentials and generates signed JWT token.
- `GET /api/auth/me` — Retrieves current user profile with role credentials.
- `GET /api/users` — Lists users, filterable by role.
- `PUT /api/users/{id}/candidate-profile` — Updates candidate communication preference, skills, phone, education (FR-03).
- `PUT /api/users/{id}/interviewer-profile` — Updates interviewer designation and organization.

### Interview Management (`/api/interviews`)
- `POST /api/interviews` — Schedules interview with title, candidate, date/time, and initial question set (FR-04).
- `GET /api/interviews` — Lists interviews filtered by role and status (`scheduled`, `in_progress`, `completed`).
- `GET /api/interviews/{id}` — Retrieves interview details and questions.
- `PUT /api/interviews/{id}/status` — Transitions interview state.
- `POST /api/interviews/{id}/questions` — Adds free-text question in real-time (FR-05).
- `POST /api/interviews/{id}/responses` — Records candidate answer per question.

### Transcripts & AI Predictions (`/api/transcripts`)
- `POST /api/interviews/{id}/transcripts` — Records speech caption or candidate ISL translation with AI prediction (FR-09).
- `GET /api/interviews/{id}/transcripts` — Retrieves chronological conversation log.
- `POST /api/transcripts/{id}/predictions` — Logs prediction with confidence score (FR-10).
- `GET /api/sign-classes` — Lists supported Indian Sign Language vocabulary classes.
- `GET /api/model-versions` — Lists registered AI models.

---

## 📂 Project Structure

```
Signbridge/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI app with CORS & lifespan
│   │   ├── api/                 # Modular API Routers
│   │   │   ├── __init__.py
│   │   │   ├── auth.py          # Register, Login, Me (JWT)
│   │   │   ├── users.py         # Profiles CRUD
│   │   │   ├── interviews.py    # Interview & Question Management
│   │   │   └── transcripts.py   # Transcript & Prediction APIs
│   │   ├── core/
│   │   │   ├── config.py        # Settings & Config
│   │   │   ├── database.py      # SQLAlchemy setup & session
│   │   │   └── security.py      # Bcrypt hashing & JWT auth
│   │   ├── models/              # 12 SQLAlchemy ORM models
│   │   ├── schemas/             # Pydantic request/response schemas
│   │   └── db/
│   │       └── seed.py          # Seed script for ISL vocabulary & mock data
│   ├── tests/
│   │   ├── test_health.py       # Health & schema checks
│   │   ├── test_database.py     # Relational integrity & cascade tests
│   │   └── test_api_core.py     # Auth, Interview, & Transcript CRUD tests
│   ├── requirements.txt
│   ├── .env
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Status dashboard, API explorer & vocabulary catalog
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── scripts/
│   ├── run_backend.bat
│   ├── run_frontend.bat
│   └── run_all.bat
├── .editorconfig
├── .gitignore
└── README.md
```

---

## ⚡ Quick Start

### 1. Launch Full Development Environment
```cmd
scripts\run_all.bat
```
- **Frontend Web UI**: [http://localhost:3000](http://localhost:3000)
- **FastAPI API & Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

### 2. Run All Automated Tests
```cmd
cd backend
venv\Scripts\pytest.exe
```
**13 / 13 tests passing (100% success rate)**
