@echo off
echo ====================================================
echo Starting SignBridge FastAPI Backend...
echo ====================================================
cd /d "%~dp0\.."
if exist "venv\Scripts\python.exe" (
    "venv\Scripts\python.exe" main.py
) else if exist "backend\venv\Scripts\python.exe" (
    "backend\venv\Scripts\python.exe" main.py
) else (
    python main.py
)
