@echo off
echo 🚀 KCA 무선국 검사 안전 AI 시스템 서버를 시작합니다...
echo.
echo 📍 프로젝트 폴더: %CD%
echo 🌐 서버 주소: http://localhost:3000
echo.
echo 서버가 시작되면 브라우저에서 위 주소로 접속하세요.
echo.
echo 서버를 중지하려면 Ctrl+C를 누르세요.
echo.
pause
npx vite --port 3000
pause

