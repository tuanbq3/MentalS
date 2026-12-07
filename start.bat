@echo off
title MentalS - Starting Backend & Frontend
echo Starting MentalS Backend (port 3001) and Frontend (port 3000)...

start "MentalS API (Backend)" cmd /k "cd /d %~dp0 && npm.cmd run dev:api"
start "MentalS Web (Frontend)" cmd /k "cd /d %~dp0 && npm.cmd run dev:web"

echo Both servers are launching in separate windows.
