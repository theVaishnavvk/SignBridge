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
| **2** | **Database Schema** | 12 MVP PostgreSQL tables (Users, Interviews, Questions, Transcripts, Predictions, Sign Classes, etc.) | ⏳ Next |
| **3** | **Backend Core** | FastAPI endpoints: Auth (JWT), User Profiles, Interview Scheduling, Transcript APIs | ⏳ Planned |
| **4** | **Frontend Core** | Candidate & Interviewer dashboards, login, room UI shell | ⏳ Planned |
| **5** | **Integration** | End-to-end data flow: UI $\leftrightarrow$ FastAPI $\leftrightarrow$ PostgreSQL | ⏳ Planned |
| **6** | **WebRTC Video** | 1:1 real-time peer video & audio connection | ⏳ Planned |
| **7** | **AI — Isolated Signs** | MediaPipe landmark pipeline + ISL classifier + confidence scores | ⏳ Planned |
| **8** | **Bidirectional Comms** | Speech-to-caption (STT) + Sign prediction to TTS | ⏳ Planned |
| **9** | **Advanced AI** | Continuous sentence-level ISL Transformer + adaptive calibration | ⏳ Future |
| **10** | **Testing & Deployment**| End-to-end evaluation, accessibility audit, security hardening | ⏳ Future |

---

## 📂 Project Structure

```
Signbridge/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py              # FastAPI application entry point
│   │   └── core/
│   │       ├── __init__.py
│   │       └── config.py        # Pydantic environment settings
│   ├── tests/
│   │   ├── __init__.py
│   │   └── test_health.py       # Unit tests for API endpoints
│   ├── venv/                    # Python virtual environment
│   ├── requirements.txt         # FastAPI, SQLAlchemy, Uvicorn, PyTest, etc.
│   ├── .env                     # Local environment settings
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Main React dashboard & status view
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

## ⚡ Quick Start (Phase 1)

### 1. Run Everything with One Command
Double-click or run from terminal:
```cmd
scripts\run_all.bat
```

### 2. Or Run Backend & Frontend Separately

**Backend:**
```cmd
cd backend
venv\Scripts\activate
python -m uvicorn app.main:app --reload --port 8000
```
- API Health Endpoint: `http://127.0.0.1:8000/api/health`
- Interactive Swagger Docs: `http://127.0.0.1:8000/docs`

**Frontend:**
```cmd
cd frontend
npm run dev
```
- Web Application: `http://localhost:3000`

### 3. Run Backend Unit Tests
```cmd
cd backend
venv\Scripts\pytest.exe
```
All Phase 1 tests execute and pass with 100% coverage on core endpoints.
