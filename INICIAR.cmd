@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Instala una version de Node.js compatible con Angular 22.
  pause
  exit /b 1
)
if not exist "node_modules\.bin\ng.cmd" (
  call npm ci
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
call npm start -- --open
pause
