# 목소리 앨범 (Voice Album)

## 프로젝트 개요
노인의 목소리를 녹음하여 가족과 공유하는 React Native 앱.
"치매 예방"이 아닌 "부모님 목소리 앨범"으로 포지셔닝하여 낙인 효과를 피함.

## 기술 스택
- React Native (Expo)
- Supabase (Auth, Database, Storage, Edge Functions)
- Clova Speech API (STT)
- Claude API (요약 생성)

## 핵심 설계 원칙
1. **노인 친화적 UI**: 최소 48dp 터치 영역, 고대비 색상, 큰 폰트 (20px 기본)
2. **가족 연결 강제**: 온보딩에서 가족 코드 입력 필수
3. **MVP 범위**: STT + 요약 + 가족 공유 (감정 분석/이상 징후 알림은 법적 검토 후)

## 주요 명령어
```bash
npm start       # 개발 서버 시작
npx tsc --noEmit  # 타입 체크
```

## 디렉토리 구조
- `src/screens/`: 화면 컴포넌트
- `src/components/`: 재사용 UI
- `src/services/`: Supabase, STT API
- `src/hooks/`: 커스텀 훅 (useRecording 등)
- `supabase/`: DB 스키마, Edge Functions

@AGENTS.md
