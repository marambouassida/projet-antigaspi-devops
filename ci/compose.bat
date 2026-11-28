@echo off
call "%~dp0env.bat"
echo [compose] projet=%PROJECT% node=%NODE_VERSION% front=%FRONT_PORT% api=%API_PORT%
docker compose -p %PROJECT% %*
exit /b %ERRORLEVEL%