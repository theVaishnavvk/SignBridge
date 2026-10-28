@echo off
echo ====================================================
echo Starting SignBridge React Frontend (Vite)...
echo ====================================================
cd /d "%~dp0\..\frontend"
set PATH=D:\BlockChain\nodejs;%PATH%
call npm.cmd run dev
