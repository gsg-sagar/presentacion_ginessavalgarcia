@echo off
chcp 65001 >nul
title Presentacion Gines Saval Garcia - Subir a GitHub
cd /d "%~dp0.."
set "REPO=https://github.com/gsg-sagar/presentacion_ginessavalgarcia.git"

echo ============================================================
echo   Subir cambios a GitHub
echo   Repositorio: gsg-sagar/presentacion_ginessavalgarcia
echo ============================================================
echo.

where git >nul 2>nul
if errorlevel 1 goto nogit

if exist ".git" goto tienegit

echo Primera vez en esta carpeta: conectando con GitHub...
echo (si se abre una ventana de GitHub, inicia sesion en ella)
echo.
git init
if errorlevel 1 goto fallo
git symbolic-ref HEAD refs/heads/main
git remote add origin %REPO%
git fetch origin
if errorlevel 1 goto fallo
git reset origin/main
if errorlevel 1 goto fallo
echo.

:tienegit
git remote get-url origin >nul 2>nul
if errorlevel 1 git remote add origin %REPO%
git symbolic-ref HEAD refs/heads/main >nul 2>nul

set "GMAIL="
for /f "delims=" %%i in ('git config user.email') do set "GMAIL=%%i"
if defined GMAIL goto identok
echo Git necesita tu nombre y tu correo para firmar los cambios (solo esta vez).
set /p GNAME=Tu nombre: 
set /p GMAIL=Tu correo: 
git config user.name "%GNAME%"
git config user.email "%GMAIL%"
echo.

:identok
git add -A
git diff --cached --quiet
if not errorlevel 1 goto sincambios

echo Cambios que se van a subir:
git status --short
echo.

set "MENSAJE="
set /p MENSAJE=Describe el cambio (Enter = Actualizar presentacion): 
if not defined MENSAJE set "MENSAJE=Actualizar presentacion"
set "MENSAJE=%MENSAJE:"=%"

git commit -m "%MENSAJE%"
if errorlevel 1 goto fallo

git push -u origin main
if not errorlevel 1 goto ok

echo.
echo GitHub tiene cambios que no estan aqui. Intentando combinarlos...
git pull --rebase origin main
if errorlevel 1 goto fallo
git push -u origin main
if errorlevel 1 goto fallo

:ok
echo.
echo ============================================================
echo   Listo. En 1-2 minutos se actualiza la web publicada.
echo ============================================================
echo.
pause
exit /b 0

:sincambios
echo No hay cambios nuevos que subir.
echo.
pause
exit /b 0

:nogit
echo [ERROR] Git no esta instalado en este ordenador.
echo Descargalo de https://git-scm.com/download/win y vuelve a ejecutar este archivo.
echo.
pause
exit /b 1

:fallo
echo.
echo [ERROR] Algo ha fallado. Lee los mensajes de arriba.
echo Causas habituales: sin internet, sesion de GitHub no iniciada
echo o sin permisos sobre el repositorio.
echo.
pause
exit /b 1
