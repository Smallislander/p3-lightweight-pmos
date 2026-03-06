@echo off
setlocal
set LOGDIR=C:\OpenClawAutomation\logs
if not exist "%LOGDIR%" mkdir "%LOGDIR%"
set LOGFILE=%LOGDIR%\run-job-%DATE:~-4,4%%DATE:~-10,2%%DATE:~-7,2%.log

echo [%DATE% %TIME%] Triggering scheduled job...>> "%LOGFILE%"
REM Option A: run your local pipeline directly
REM cd /d C:\path\to\openclaw-writes
REM npm run daily-brief >> "%LOGFILE%" 2>&1

REM Option B: force-run an OpenClaw cron job by ID (replace ID)
REM openclaw cron run <CRON_JOB_ID> >> "%LOGFILE%" 2>&1

echo [%DATE% %TIME%] (Fill in Option A or B in this file).>> "%LOGFILE%"
endlocal
