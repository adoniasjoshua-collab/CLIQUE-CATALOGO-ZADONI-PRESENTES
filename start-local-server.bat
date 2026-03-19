@echo off
set PORT=5500
cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel%==0 (
  start "Zadoni Local Server" cmd /k "cd /d \"%~dp0\" && python -m http.server %PORT%"
) else (
  start "Zadoni Local Server" cmd /k "cd /d \"%~dp0\" && py -m http.server %PORT%"
)
