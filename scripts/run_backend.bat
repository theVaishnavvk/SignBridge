@echo off
echo ====================================================
echo Starting SignBridge FastAPI Backend...
echo ====================================================
cd /d "%~dp0\..\backend"
set PYTHONPATH=%cd%
call venv\Scripts\activate.bat
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
