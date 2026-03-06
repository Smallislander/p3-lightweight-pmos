@echo off
setlocal
set LOGDIR=C:\OpenClawAutomation\logs
if not exist "%LOGDIR%" mkdir "%LOGDIR%"
set LOGFILE=%LOGDIR%\start-openclaw-%DATE:~-4,4%%DATE:~-10,2%%DATE:~-7,2%.log

echo [%DATE% %TIME%] Starting OpenClaw gateway...>> "%LOGFILE%"
openclaw gateway start >> "%LOGFILE%" 2>&1

echo [%DATE% %TIME%] Waiting 20s for gateway to come up...>> "%LOGFILE%"
timeout /t 20 /nobreak >nul

echo [%DATE% %TIME%] Checking status...>> "%LOGFILE%"
openclaw status --deep >> "%LOGFILE%" 2>&1

echo [%DATE% %TIME%] Done.>> "%LOGFILE%"
endlocal
