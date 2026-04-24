@echo off
echo ==========================================
echo    LifeCare Hospital Management Setup
echo ==========================================

echo.
echo [1/4] Installing all necessary packages...
call npm install

echo.
echo [2/4] Seeding Ambulance Data...
node src\seed_ambulances.js

echo.
echo [3/4] Seeding Lab Tests Data...
node src\seed_lab_tests.js

echo.
echo [4/4] Starting the Server!
echo Please open Google Chrome and go to: http://localhost:4000
echo.
call npm start

pause
