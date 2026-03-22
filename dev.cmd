@echo off
cd /d "%~dp0"
where npm.cmd >nul 2>nul
if %errorlevel%==0 (
  npm.cmd run dev
  goto :eof
)
if exist "%ProgramFiles%\nodejs\npm.cmd" (
  "%ProgramFiles%\nodejs\npm.cmd" run dev
  goto :eof
)
if exist "%LOCALAPPDATA%\Programs\nodejs\npm.cmd" (
  "%LOCALAPPDATA%\Programs\nodejs\npm.cmd" run dev
  goto :eof
)
echo No se encontro npm.cmd. Instala Node.js LTS desde https://nodejs.org
pause
exit /b 1
