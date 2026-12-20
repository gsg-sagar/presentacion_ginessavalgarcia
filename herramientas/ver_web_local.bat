@echo off
chcp 65001 >nul
title Presentacion Gines Saval Garcia - Servidor local
cd /d "%~dp0.."
set PUERTO=8020

echo ============================================================
echo   Presentacion Gines Saval Garcia - vista previa en local
echo ============================================================
echo.
echo   Abriendo http://localhost:%PUERTO%
echo   Para cerrar el servidor pulsa Ctrl+C o cierra esta ventana.
echo.

start "" "http://localhost:%PUERTO%"

where py >nul 2>nul
if %errorlevel%==0 (
    py -m http.server %PUERTO%
) else (
    where python >nul 2>nul
    if %errorlevel%==0 (
        python -m http.server %PUERTO%
    ) else (
        echo   [ERROR] No se ha encontrado Python. Instalalo desde https://www.python.org
        pause
    )
)
