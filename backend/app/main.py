from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone
import sys
import os

from app.core.config import settings

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="SignBridge: An AI-Powered Accessible Interview Platform for Deaf and Hard-of-Hearing Individuals (Phase 1 MVP)"
)

# Enable CORS for frontend local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "*"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "project": "SignBridge",
        "tagline": "AI-Powered Interview Platform for DHH Individuals",
        "phase": "Phase 1: Environment Setup",
        "status": "operational",
        "docs_url": "/docs"
    }

@app.get(f"{settings.API_V1_STR}/health")
def health_check():
    return {
        "status": "ok",
        "service": "SignBridge FastAPI Backend",
        "phase": "Phase 1: Environment Setup Complete",
        "python_version": sys.version.split()[0],
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "database_target": {
            "host": settings.POSTGRES_SERVER,
            "port": settings.POSTGRES_PORT,
            "database": settings.POSTGRES_DB
        }
    }

@app.get(f"{settings.API_V1_STR}/info")
def project_info():
    return {
        "project": "SignBridge",
        "group": 7,
        "team": ["Akash VG", "Keerthana Devan", "Nithya Manoj", "Vaishnav Kesavan"],
        "guide": "Mr. Nevin V Adatte",
        "phases": {
            "1": "Environment Setup (Python, Node, PostgreSQL, Git, Vite + FastAPI)",
            "2": "Database Schema (PostgreSQL 12 MVP tables)",
            "3": "Backend Core (FastAPI Auth, Interviews, Transcripts CRUD)",
            "4": "Frontend Core (Dashboards & Interview Room UI)",
            "5": "Integration (Frontend + Backend + DB end-to-end)",
            "6": "WebRTC Video (1:1 Video Connection)",
            "7": "AI Isolated Signs (MediaPipe + Classifier)",
            "8": "Bidirectional Communication (STT + TTS)",
            "9": "Continuous ISL Translation (Transformer)",
            "10": "Testing & Deployment"
        }
    }
