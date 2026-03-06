@echo off
setlocal
set LOGDIR=C:\OpenClawAutomation\logs
if not exist "%LOGDIR%" mkdir "%LOGDIR%"
set LOGFILE=%LOGDIR%\shutdown-%DATE:~-4,4%%DATE:~-10,2%%DATE:~-7,2%.log

echo [%DATE% %TIME%] Shutting down system now...>> "%LOGFILE%"
shutdown /s /t 0
endlocal
