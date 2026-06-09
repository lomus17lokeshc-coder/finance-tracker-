@echo off
cd /d "%~dp0finance_tracker"
echo Starting Finance Tracker...
echo Open in browser: http://127.0.0.1:8000/
python manage.py runserver 127.0.0.1:8000
pause
