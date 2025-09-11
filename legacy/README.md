# Legacy UI Assets - KCA 안전 AI 시스템

이 폴더는 React 기반 프로젝트를 Python Flask로 변환하기 위해 추출된 HTML, CSS, JavaScript 자산들을 포함합니다.

## 📁 폴더 구조

```
legacy/
├── index.html              # 홈페이지
├── safety-analysis.html    # 안전 분석 페이지
├── inspection-guide.html   # 검사 가이드 페이지
├── about.html              # 시스템 소개 페이지
├── css/
│   └── styles.css          # 통합 CSS 스타일시트
├── js/
│   ├── main.js             # 메인 JavaScript 기능
│   ├── weather.js          # 기상 위젯 기능
│   ├── safety-analysis.js  # 안전 분석 페이지 기능
│   └── inspection-guide.js # 검사 가이드 페이지 기능
└── README.md               # 이 파일
```

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: #2563eb (파란색)
- **Danger**: #dc2626 (빨간색)
- **Warning**: #d97706 (주황색)
- **Success**: #16a34a (녹색)
- **Gray**: #f9fafb ~ #111827 (회색 스케일)

### 타이포그래피
- **폰트**: Noto Sans KR (Google Fonts)
- **크기**: 반응형 디자인 (모바일 우선)

### 아이콘
- **라이브러리**: Lucide Icons
- **CDN**: `https://unpkg.com/lucide@latest/dist/umd/lucide.js`

## 🔧 주요 기능

### 1. 반응형 디자인
- 모바일 우선 접근법
- 768px, 1024px 브레이크포인트
- 플렉스박스 및 그리드 레이아웃

### 2. 네비게이션
- 모바일 햄버거 메뉴
- 활성 페이지 표시
- 부드러운 애니메이션

### 3. 인터랙티브 요소
- 이미지 업로드 (드래그 앤 드롭)
- 실시간 기상 위젯
- 폼 검증 및 제출
- 스크롤 애니메이션

### 4. 안전 분석 시스템
- 현장 정보 입력 폼
- 이미지 분석 시뮬레이션
- 위험도 계산 및 표시
- 안전 권고사항 생성

### 5. 검사 가이드
- 무선국 유형별 가이드
- 단계별 체크리스트
- 안전 수칙 표시
- 응급상황 연락처

## 🚀 Flask 통합 가이드

### 1. 정적 파일 설정
```python
# Flask 앱에서 정적 파일 경로 설정
app.static_folder = 'legacy'
app.static_url_path = '/static'
```

### 2. 템플릿 변환
- HTML 파일을 Jinja2 템플릿으로 변환
- `{{ url_for('static', filename='css/styles.css') }}` 형태로 경로 수정
- 동적 데이터 바인딩 추가

### 3. API 엔드포인트
- `/api/weather` - 기상 정보 제공
- `/api/analyze` - 안전 분석 수행
- `/api/upload` - 이미지 업로드 처리

### 4. 데이터베이스 연동
- 검사 기록 저장
- 사용자 설정 관리
- 분석 결과 히스토리

## 📱 브라우저 지원

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🛠 개발 도구

### CSS 프레임워크
- 커스텀 CSS (Tailwind 스타일 유틸리티 클래스)
- CSS 변수 사용
- Flexbox & Grid 레이아웃

### JavaScript 기능
- ES6+ 문법 사용
- 모듈화된 구조
- 이벤트 위임 패턴
- 로컬 스토리지 활용

### 성능 최적화
- 지연 로딩
- 이미지 최적화
- CSS/JS 압축 권장
- 캐시 전략 구현

## 📋 체크리스트

### 완성된 기능
- ✅ 홈페이지 레이아웃
- ✅ 반응형 네비게이션
- ✅ 안전 분석 폼
- ✅ 이미지 업로드
- ✅ 기상 위젯
- ✅ 검사 가이드
- ✅ 소개 페이지
- ✅ 푸터 정보

### Flask 통합시 필요한 작업
- [ ] Jinja2 템플릿 변환
- [ ] API 엔드포인트 구현
- [ ] 데이터베이스 스키마 설계
- [ ] 실제 기상 API 연동
- [ ] 파일 업로드 처리
- [ ] AI 분석 로직 구현
- [ ] 사용자 인증 시스템
- [ ] 관리자 페이지

## 🔗 외부 의존성

1. **Lucide Icons**: 아이콘 라이브러리
2. **Google Fonts**: Noto Sans KR 폰트
3. **Weather API**: 기상 정보 (구현 필요)

## 📝 주의사항

1. **API 키**: 기상 API 키는 환경 변수로 관리 필요
2. **보안**: 파일 업로드시 보안 검증 필수
3. **성능**: 이미지 최적화 및 캐싱 전략 구현
4. **접근성**: ARIA 레이블 및 키보드 네비게이션 개선 가능

---

본 자산들은 React + TypeScript + Tailwind CSS 프로젝트에서 추출되어 순수 HTML/CSS/JavaScript로 변환되었습니다.