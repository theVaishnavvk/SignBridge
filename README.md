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
| **4** | **Frontend Core** | Candidate & Interviewer dashboards, login, interview room shell (dual video + captions + confidence % + live transcript) | **✅ Completed** |
| **5** | **Full Integration** | End-to-end interview scheduling and persistent DB flow | ⏳ **Next Phase** |
| **6** | **WebRTC Video** | 1:1 real-time peer video & audio connection | ⏳ Planned |
| **7** | **AI — Isolated Signs** | MediaPipe landmark pipeline + ISL classifier + confidence scores | ⏳ Planned |
| **8** | **Bidirectional Comms** | Speech-to-caption (STT) + Sign prediction to TTS | ⏳ Planned |
| **9** | **Advanced AI** | Continuous sentence-level ISL Transformer + adaptive calibration | ⏳ Future |
| **10** | **Testing & Deployment**| End-to-end evaluation, accessibility audit, security hardening | ⏳ Future |

---

## 💻 Frontend Views (Phase 4)

1. **Authentication Modal ([`AuthModal.jsx`](file:///d:/Signbridge/frontend/src/components/AuthModal.jsx))**:
   - Tabbed Login & Registration with role selection (`candidate` vs `interviewer`).
   - One-Click Demo Credentials for rapid testing:
     - **Candidate**: `candidate@example.com` (Rahul Sharma — ISL signer)
     - **Interviewer**: `interviewer@techcorp.com` (Dr. Priya Menon — Technical Hiring Lead)
2. **Candidate Dashboard ([`CandidateDashboard.jsx`](file:///d:/Signbridge/frontend/src/components/CandidateDashboard.jsx))**:
   - Profile management: preferred mode (`ISL`, `Text`, `Both`), skills, phone, education (FR-03).
   - Upcoming scheduled interviews list with direct **"Enter Interview Room"** button.
   - Completed interviews list with **"View Transcript"** access.
3. **Interviewer Dashboard ([`InterviewerDashboard.jsx`](file:///d:/Signbridge/frontend/src/components/InterviewerDashboard.jsx))**:
   - Organization and designation credentials.
   - **"Schedule New Interview" Modal (FR-04, FR-05)**: Select candidate, set date/time, duration, and dynamic question bank.
   - Active interview sessions with **"Launch Interview Room"** button.
4. **Accessible Interview Room ([`InterviewRoom.jsx`](file:///d:/Signbridge/frontend/src/components/InterviewRoom.jsx))**:
   - Dual video panes (Candidate pane + Interviewer pane) with camera/mic hardware toggles.
   - Live Interviewer Speech-to-Text caption banner (FR-07).
   - Live Candidate ISL Translation strip with **Confidence Score Indicator (%) and Low-Confidence Warning Flag** (FR-08, FR-10).
   - Current question carousel for hiring panel.
   - Interactive sign & speech simulators to preview bidirectional communication before AI pipeline integration.
   - Real-time slide-out transcript recorder (FR-09).
5. **Post-Interview Transcript View ([`TranscriptView.jsx`](file:///d:/Signbridge/frontend/src/components/TranscriptView.jsx))**:
   - Chronological transcript review, speaker tags, AI confidence pills, and text file export (`.txt`).

---

## 📂 Project Structure

```
Signbridge/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app with CORS & lifespan
│   │   ├── api/                 # Modular API Routers (auth, users, interviews, transcripts)
│   │   ├── core/                # Settings, database session, bcrypt & JWT security
│   │   ├── models/              # 12 SQLAlchemy ORM models
│   │   ├── schemas/             # Pydantic request/response schemas
│   │   └── db/seed.py           # Seed script for ISL vocabulary & mock data
│   ├── tests/
│   │   ├── test_health.py       # Health & schema checks
│   │   ├── test_database.py     # Relational integrity & cascade tests
│   │   └── test_api_core.py     # Auth, Interview, & Transcript CRUD tests
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx               # Header & role switcher
│   │   │   ├── AuthModal.jsx            # Sign in / register modal with demo buttons
│   │   │   ├── CandidateDashboard.jsx   # Candidate portal & upcoming sessions
│   │   │   ├── InterviewerDashboard.jsx # Interviewer portal & session scheduler
│   │   │   ├── InterviewRoom.jsx        # Dual-video room, captions & ISL strip
│   │   │   └── TranscriptView.jsx       # Post-interview transcript viewer & export
│   │   ├── services/
│   │   │   └── api.js                   # REST client for FastAPI endpoints
│   │   ├── App.jsx                      # App root router & state manager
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

### 2. Run Automated Verification Tests
```cmd
cd backend
venv\Scripts\pytest.exe
```
**13 / 13 tests passing (100% success rate)**
