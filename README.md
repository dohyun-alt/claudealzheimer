# 목소리 앨범 (Voice Album)

부모님의 소중한 목소리를 녹음하고 가족과 공유하는 앱입니다.

## 핵심 기능

- **음성 녹음**: 부모님의 이야기를 쉽게 녹음
- **STT 변환**: Clova Speech API로 음성을 텍스트로 변환
- **AI 요약**: Claude API로 녹음 내용을 간결하게 요약
- **가족 공유**: 가족 코드로 연결하여 녹음 공유
- **리마인더**: 정해진 시간에 녹음 알림

## 기술 스택

- **프론트엔드**: React Native (Expo)
- **백엔드**: Supabase (PostgreSQL, Auth, Storage, Edge Functions)
- **STT**: Naver Clova Speech API
- **AI**: Claude API (요약)

## 시작하기

### 1. 환경 변수 설정

```bash
cp .env.example .env
```

`.env` 파일에 API 키 설정:
- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_CLOVA_SECRET`

### 2. 의존성 설치

```bash
npm install
```

### 3. Supabase 설정

1. [Supabase](https://supabase.com) 프로젝트 생성
2. `supabase/migrations/001_initial_schema.sql` 실행
3. Edge Functions 배포: `supabase functions deploy summarize`

### 4. 앱 실행

```bash
npm start
```

## 프로젝트 구조

```
src/
├── components/     # 재사용 가능한 UI 컴포넌트
├── screens/        # 화면 컴포넌트
├── navigation/     # 네비게이션 설정
├── services/       # API 서비스 (Supabase, STT)
├── hooks/          # 커스텀 훅
├── types/          # TypeScript 타입 정의
├── constants/      # 상수 (색상, 사이즈 등)
└── utils/          # 유틸리티 함수
```

## 디자인 원칙

- **노인 친화적 UI**: 큰 터치 영역 (56dp+), 고대비 색상, 큰 폰트
- **따뜻한 감성**: 오렌지/녹색 계열의 편안한 색상
- **직관적 UX**: 최소한의 단계, 명확한 피드백

## MVP 범위

포함:
- 음성 녹음 + STT + 요약
- 가족 연결 (코드 기반)
- 앨범 보기 + 재생
- 리마인더 알림

제외 (법적 검토 후 추가):
- 감정 분석
- 이상 징후 알림

## 라이선스

MIT
