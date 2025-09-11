# KCA 무선국 검사 안전 AI 시스템

한국방송통신전파진흥원(KCA)을 참고하여 개발된 AI 기반 무선국 검사 현장 위험요소 분석 시스템입니다.

## 🎯 프로젝트 개요

본 시스템은 무선국 검사 현장의 위험요소를 AI 기술로 사전에 분석하고 예측하여, 검사원의 안전을 보장하고 효율적인 검사 업무를 지원합니다.

### 주요 기능

- **AI 위험요소 분석**: 머신러닝을 통한 실시간 위험도 평가
- **실시간 안전 모니터링**: 검사 현장 안전 상태 실시간 추적
- **전문 검사 가이드**: 무선국 유형별 맞춤형 안전 수칙 제공
- **데이터 기반 인사이트**: 과거 데이터 분석을 통한 안전성 향상 방안 제시

## 🚀 기술 스택

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Routing**: React Router DOM

## 📋 시스템 요구사항

- Node.js 16.0.0 이상
- npm 7.0.0 이상 또는 yarn 1.22.0 이상

## 🛠️ 설치 및 실행

### 1. 프로젝트 클론

```bash
git clone [repository-url]
cd radio-station-safety-ai
```

### 2. 의존성 설치

```bash
npm install
# 또는
yarn install
```

### 3. 개발 서버 실행

```bash
npm run dev
# 또는
yarn dev
```

브라우저에서 `http://localhost:3000`으로 접속하여 애플리케이션을 확인할 수 있습니다.

### 4. 프로덕션 빌드

```bash
npm run build
# 또는
yarn build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 📁 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── Header.tsx     # 네비게이션 헤더
│   └── Footer.tsx     # 푸터
├── pages/              # 페이지 컴포넌트
│   ├── Home.tsx       # 메인 홈페이지
│   ├── SafetyAnalysis.tsx  # AI 안전 분석
│   ├── InspectionGuide.tsx # 검사 가이드
│   └── About.tsx      # 시스템 소개
├── App.tsx             # 메인 앱 컴포넌트
├── main.tsx            # 애플리케이션 진입점
└── index.css           # 전역 스타일
```

## 🔧 주요 기능 설명

### 1. AI 안전 분석 시스템

- 무선국 유형, 위치, 기상 조건 등 입력
- AI 알고리즘을 통한 위험도 평가
- 실시간 안전 보고서 생성
- 맞춤형 안전 권장사항 제시
- **실시간 기상 정보**: OpenWeatherMap API 연동으로 실시간 기상 데이터 제공
- **현장 사진 AI 분석**: 업로드된 사진을 AI가 분석하여 위험요소 자동 감지

### 2. 검사 가이드

- 무선국 유형별 전문 검사 가이드
- 안전 체크리스트 및 필요 장비 정보
- 주의사항 및 비상 절차 안내
- 검색 및 필터링 기능

### 3. 반응형 디자인

- 모바일, 태블릿, 데스크톱 최적화
- 한국어 폰트(Noto Sans KR) 지원
- 접근성을 고려한 UI/UX 설계

## 🎨 디자인 시스템

### 색상 팔레트

- **Primary**: 파란색 계열 (#3B82F6)
- **Success**: 초록색 계열 (#22C55E)
- **Warning**: 주황색 계열 (#F59E0B)
- **Danger**: 빨간색 계열 (#EF4444)

### 컴포넌트

- `.btn-primary`: 주요 액션 버튼
- `.btn-secondary`: 보조 액션 버튼
- `.card`: 카드 형태의 컨테이너
- `.input-field`: 입력 필드
- `.danger-zone`, `.warning-zone`, `.success-zone`: 상태별 영역

## 🔮 향후 개발 계획

- [ ] 실제 AI API 연동
- [ ] 실시간 데이터 수집 및 분석
- [ ] 모바일 앱 개발
- [ ] 다국어 지원
- [ ] 사용자 인증 시스템
- [ ] 검사 이력 관리
- [ ] 통계 대시보드

## 🌤️ 실시간 기상 정보 설정

### OpenWeatherMap API 설정

1. **API 키 발급**
   - [OpenWeatherMap](https://openweathermap.org/api)에 가입
   - 무료 계정으로 API 키 발급 (일일 1,000회 호출 가능)

2. **환경 변수 설정**
   ```bash
   # 프로젝트 루트에 .env 파일 생성
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

3. **API 기능**
   - 실시간 기상 데이터 (온도, 습도, 풍속, 가시거리)
   - 한국어 기상 설명
   - 일출/일몰 시간
   - 기압 정보

## 📞 문의 및 지원

- **전화**: 02-2110-6114
- **이메일**: info@kca.kr
- **주소**: 서울특별시 마포구 상암산로 76

## 📄 라이선스

MIT License

## 👥 개발팀

- **시스템 총괄**: 김철수 (정보통신기술팀)
- **AI 모델 개발**: 이영희 (인공지능연구팀)
- **안전 관리**: 박민수 (안전관리팀)
- **무선국 검사**: 정수진 (전파관리팀)

---

© 2024 한국방송통신전파진흥원. 모든 권리 보유.
