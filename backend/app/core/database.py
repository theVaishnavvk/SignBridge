import os
import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from app.core.config import settings

logger = logging.getLogger(__name__)

# Determine Database URL
# If POSTGRESQL is available or configured, use it; otherwise fallback to SQLite for portable dev/testing
database_url = settings.get_database_url

# If database_url is sqlite, configure connect_args
connect_args = {}
if database_url.startswith("sqlite"):
    connect_args = {"check_same_thread": False}

try:
    engine = create_engine(
        database_url,
        connect_args=connect_args,
        pool_pre_ping=True
    )
except Exception as e:
    logger.warning(f"Failed to connect using {database_url}: {e}. Falling back to SQLite.")
    database_url = "sqlite:///./signbridge.db"
    engine = create_engine(database_url, connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def init_db(target_engine=None):
    """Create all database tables based on registered SQLAlchemy models."""
    use_engine = target_engine or engine
    import app.models  # ensure all models are registered
    Base.metadata.create_all(bind=use_engine)
    logger.info("All database tables created successfully.")
