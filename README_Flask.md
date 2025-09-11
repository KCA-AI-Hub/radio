# KCA 안전 AI 시스템 - Flask 버전

AI 기반 무선국 검사 현장 위험요소 분석 시스템의 Python Flask 웹 애플리케이션입니다.

## 🚀 빠른 시작

### 1. 의존성 설치
```bash
pip install -r requirements.txt
```

### 2. 애플리케이션 실행
```bash
python run.py
```

또는

```bash
python app.py
```

### 3. 웹 브라우저에서 접속
```
http://localhost:5000
```

## 📁 프로젝트 구조

```
C:\pilot\radio\
├── app.py                  # Flask 메인 애플리케이션
├── run.py                  # 개발 서버 실행 스크립트
├── requirements.txt        # Python 의존성
├── README_Flask.md        # 이 파일
├── 
├── templates/             # Jinja2 템플릿
│   ├── base.html         # 기본 레이아웃
│   ├── index.html        # 홈페이지
│   └── errors/           # 에러 페이지
├── 
├── static/               # 정적 파일
│   ├── css/
│   │   └── main.css     # 메인 스타일시트 (theme.css 기반)
│   ├── js/
│   │   └── main.js      # 메인 JavaScript
│   └── images/          # 이미지 파일
├── 
├── uploads/             # 업로드된 파일 저장소
├── legacy/              # 기존 HTML/CSS/JS (참고용)
└── statics/
    └── theme.css        # 기존 테마 파일
```

## 🎨 디자인 시스템

### 색상 체계
- **Primary**: OKLCH 기반 색상 시스템
- **다크 모드**: 자동 지원
- **한국어 폰트**: Noto Sans KR + Inter

### CSS 프레임워크
- 커스텀 CSS 시스템 (theme.css 기반)
- CSS 변수를 활용한 테마 시스템
- 반응형 디자인 (모바일 우선)

## 🔧 주요 기능

### 1. 홈페이지 (`/`)
- 시스템 소개 및 주요 통계
- 실시간 기상 정보 위젯
- AI 기능 소개 카드

### 2. 안전 분석 (`/safety-analysis`)
- 현장 정보 입력 폼
- 이미지 업로드 기능
- AI 분석 결과 표시

### 3. 검사 가이드 (`/inspection-guide`)
- 무선국 유형별 검사 가이드
- 안전 수칙 및 체크리스트

### 4. 시스템 소개 (`/about`)
- 시스템 상세 설명
- 기술 스택 정보

## 🔌 API 엔드포인트

### 기상 정보 API
```
GET /api/weather?location=서울특별시
```

### 안전 분석 API
```
POST /api/analyze
Content-Type: multipart/form-data

- location: 검사 위치
- stationType: 무선국 유형
- inspectionDate: 검사 예정일
- inspectionTime: 검사 예정시간
- additionalInfo: 추가 정보
- images: 현장 이미지 파일들
```

### 파일 업로드 API
```
POST /api/upload
Content-Type: multipart/form-data

- file: 업로드할 파일
```

## 🛠 개발 설정

### 환경 변수
```bash
# .env 파일 생성 (선택사항)
FLASK_ENV=development
FLASK_DEBUG=1
SECRET_KEY=your-secret-key-here
UPLOAD_FOLDER=uploads
MAX_CONTENT_LENGTH=16777216  # 16MB
```

### 개발 도구
- **디버그 모드**: 자동 활성화
- **핫 리로드**: 파일 변경 시 자동 재시작
- **에러 처리**: 개발 친화적 에러 페이지

## 📱 브라우저 지원

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🔒 보안 고려사항

### 파일 업로드
- 허용된 확장자만 업로드 가능 (jpg, png, gif)
- 파일 크기 제한 (16MB)
- 안전한 파일명 처리

### 폼 검증
- 서버 사이드 검증
- CSRF 보호 (향후 구현)
- XSS 방지

## 📋 향후 개발 계획

### 데이터베이스 연동
```bash
# SQLAlchemy 또는 다른 ORM 사용
pip install Flask-SQLAlchemy
```

### 실제 AI 모델 통합
```bash
# 머신러닝 라이브러리
pip install scikit-learn tensorflow torch
```

### 실제 기상 API 연동
```bash
# OpenWeatherMap API 키 설정
OPENWEATHER_API_KEY=your-api-key-here
```

### 사용자 인증
```bash
# Flask-Login 또는 JWT
pip install Flask-Login PyJWT
```

### 관리자 페이지
```bash
# Flask-Admin
pip install Flask-Admin
```

## 🐛 문제 해결

### 일반적인 문제들

1. **포트 5000이 사용 중인 경우**
   ```python
   # app.py 또는 run.py에서 포트 변경
   app.run(port=8000)
   ```

2. **정적 파일이 로드되지 않는 경우**
   - static 폴더 경로 확인
   - 캐시 클리어 (Ctrl+F5)

3. **템플릿이 렌더링되지 않는 경우**
   - templates 폴더 위치 확인
   - Jinja2 문법 오류 확인

### 로그 확인
```python
# app.py에서 로깅 레벨 조정
import logging
logging.basicConfig(level=logging.DEBUG)
```

## 📞 지원

- **개발팀**: KCA 안전 AI 개발팀
- **이슈 리포트**: 내부 이슈 트래커 활용
- **문서**: 프로젝트 위키 참조

---

본 프로젝트는 한국방송통신전파진흥원(KCA)의 무선국 검사원 안전을 위해 개발되었습니다.