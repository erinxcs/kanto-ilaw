@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "PY=python"
if exist ".venv\Scripts\python.exe" set "PY=.venv\Scripts\python.exe"
"%PY%" render.py final || exit /b 1
"%PY%" mix.py || exit /b 1
"%PY%" review_cut.py Pasahero.mp4 --out qa/delivery || exit /b 1
echo Pasahero.mp4 ready for visual review.
