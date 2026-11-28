@echo off
if "%RUN_ID%"=="" exit /b 0
if not exist reports mkdir reports
for %%V in (%NODE_VERSIONS%) do (
  docker compose -p %RUN_ID%-n%%V logs --no-color --timestamps > reports\containers-node%%V.log 2>&1
)
exit /b 0
