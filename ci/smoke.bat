@echo off
call "%~dp0env.bat"
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\smoke.ps1 -FrontUrl http://127.0.0.1:%FRONT_PORT% -ApiUrl http://127.0.0.1:%API_PORT% -OutDir reports\smoke-node%NODE_VERSION% -Level %1
exit /b %ERRORLEVEL%