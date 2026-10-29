from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from sqlalchemy.orm import Session
from datetime import datetime, timezone
import sys

from app.core.config import settings
from app.core.database import engine, get_db, init_db, Base
from app.api import api_router
import app.models  # register all models

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Initialize tables if not already present
    try:
        init_db()
    except Exception as e:
        print(f"Startup notice on init_db: {e}")
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="SignBridge: An AI-Powered Accessible Interview Platform for Deaf and Hard-of-Hearing Individuals (Phase 1, 2 & 3 MVP)",
    lifespan=lifespan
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

# Mount all Core API routes
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
def read_root():
    return {
        "project": "SignBridge",
        "tagline": "AI-Powered Interview Platform for DHH Individuals",
        "current_phase": "Phase 3: Backend Core",
        "status": "operational",
        "docs_url": "/docs"
    }

@app.get(f"{settings.API_V1_STR}/health")
def health_check():
    return {
        "status": "ok",
        "service": "SignBridge FastAPI Backend",
        "phase": "Phase 3: Backend Core Active",
        "python_version": sys.version.split()[0],
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "database_target": {
            "host": settings.POSTGRES_SERVER,
            "port": settings.POSTGRES_PORT,
            "database": settings.POSTGRES_DB
        }
    }

@app.get(f"{settings.API_V1_STR}/schema")
def get_schema_info():
    """Returns details of all 12 ER Diagram tables registered in the database schema."""
    tables_info = []
    for table_name, table in Base.metadata.tables.items():
        columns = [
            {
                "name": col.name,
                "type": str(col.type),
                "primary_key": col.primary_key,
                "nullable": col.nullable,
                "foreign_keys": [str(fk.target_fullname) for fk in col.foreign_keys]
            }
            for col in table.columns
        ]
        tables_info.append({
            "table_name": table_name,
            "column_count": len(columns),
            "columns": columns
        })

    return {
        "total_tables": len(tables_info),
        "tables": tables_info,
        "phase": "Phase 3 (Backend Core + DB Schema)",
        "source": "Slide 16 ER Diagram & PRD Sec. 7"
    }

@app.get(f"{settings.API_V1_STR}/info")
def project_info():
    return {
        "project": "SignBridge",
        "group": 7,
        "team": ["Akash VG", "Keerthana Devan", "Nithya Manoj", "Vaishnav Kesavan"],
        "guide": "Mr. Nevin V Adatte",
        "phases": {
            "1": "Environment Setup (Python, Node, PostgreSQL, Git, Vite + FastAPI) [DONE]",
            "2": "Database Schema (PostgreSQL 12 MVP tables) [DONE]",
            "3": "Backend Core (FastAPI Auth, Interviews, Transcripts CRUD) [ACTIVE]",
            "4": "Frontend Core (Dashboards & Interview Room UI)",
            "5": "Integration (Frontend + Backend + DB end-to-end)",
            "6": "WebRTC Video (1:1 Video Connection)",
            "7": "AI Isolated Signs (MediaPipe + Classifier)",
            "8": "Bidirectional Communication (STT + TTS)",
            "9": "Continuous ISL Translation (Transformer)",
            "10": "Testing & Deployment"
        }
    }
