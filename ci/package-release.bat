@echo off
set VERSION=%TAG_NAME%
if not exist artifacts mkdir artifacts
docker tag antigaspi-backend:%RUN_ID%-node22 antigaspi-backend:%VERSION% || exit /b 1
docker tag antigaspi-frontend:%RUN_ID%-node22 antigaspi-frontend:%VERSION% || exit /b 1
docker create --name extract-%RUN_ID% antigaspi-frontend:%VERSION% || exit /b 1
docker cp extract-%RUN_ID%:/usr/share/nginx/html artifacts\dist || exit /b 1
docker rm extract-%RUN_ID%
tar -czf artifacts\frontend-dist-%VERSION%.tar.gz -C artifacts dist || exit /b 1
rmdir /s /q artifacts\dist
docker save -o artifacts\antigaspi-images-%VERSION%.tar antigaspi-backend:%VERSION% antigaspi-frontend:%VERSION% || exit /b 1
dir artifacts
