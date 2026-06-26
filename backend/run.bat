@echo off
cd /d "%~dp0"
if not exist ".venv" (
    echo Creating virtual environment...
    python -m venv .venv
)
call .venv\Scripts\activate.bat
pip install -q -r requirements.txt
if not exist "data" mkdir data
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
