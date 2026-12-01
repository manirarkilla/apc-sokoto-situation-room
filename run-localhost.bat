@echo off
title APC Sokoto State Situation Room - Localhost Runner
echo ========================================================
echo   APC SOKOTO STATE SITUATION ROOM — 2027 GENERAL ELECTIONS
echo   Starting Localhost Server...
echo ========================================================
echo.
echo 1. Opening web browser to http://localhost:8090/
start "" "http://localhost:8090/"
echo 2. Launching background web server...
echo.
powershell -ExecutionPolicy Bypass -NoProfile -File "%~dp0server.ps1"
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Opening index.html directly in default browser...
    start "" "%~dp0index.html"
)
pause
