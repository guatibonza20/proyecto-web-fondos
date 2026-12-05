@echo off
chcp 65001 >nul
title Web Fondos Paneleros
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  No se encontro Node.js. Descargalo de https://nodejs.org ^(version LTS^) e intenta de nuevo.
  echo.
  start https://nodejs.org
  pause
  exit /b
)

echo  Revisando dependencias, espera un momento...
call npm install --no-audit --no-fund

echo.
echo  Abriendo el sitio en http://localhost:4321
echo  Para detenerlo, cierra esta ventana.
echo.
call npm run dev -- --open
