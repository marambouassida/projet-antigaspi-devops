@echo off
if "%RUN_ID%"=="" exit /b 0
for %%V in (%NODE_VERSIONS%) do (
  docker compose -p %RUN_ID%-n%%V down -v --remove-orphans
  docker rmi antigaspi-backend:%RUN_ID%-node%%V antigaspi-frontend:%RUN_ID%-node%%V
)
docker image prune -f
exit /b 0
