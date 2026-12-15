@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 22 first. & pause & exit /b 1)
node -e "require('node:sqlite')" || (echo Node.js 22.13 or newer required. & pause & exit /b 1)
start "" http://localhost:5173
node server.mjs
pause
