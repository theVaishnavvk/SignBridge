from fastapi import APIRouter
from app.api.auth import router as auth_router
from app.api.users import router as users_router
from app.api.interviews import router as interviews_router
from app.api.transcripts import router as transcripts_router

api_router = APIRouter()
api_router.include_router(auth_router)
api_router.include_router(users_router)
api_router.include_router(interviews_router)
api_router.include_router(transcripts_router)

__all__ = ["api_router"]
