@echo off
echo ====================================================
echo Starting SignBridge React Frontend (Vite)...
echo ====================================================
cd /d "%~dp0\..\frontend"
call npm.cmd run dev
