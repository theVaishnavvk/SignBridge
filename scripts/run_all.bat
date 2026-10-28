@echo off
echo ====================================================
echo Launching SignBridge Full Development Environment
echo ====================================================

start "SignBridge Backend" cmd /k "%~dp0run_backend.bat"
start "SignBridge Frontend" cmd /k "%~dp0run_frontend.bat"

echo Both Backend and Frontend services are launching in separate windows.
echo Frontend: http://localhost:3000
echo Backend API: http://127.0.0.1:8000
echo Swagger Docs: http://127.0.0.1:8000/docs
