// 사용자 타입
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'parent' | 'child';
  familyId: string | null;
  createdAt: string;
  reminderTime: string | null; // HH:MM 형식
}

// 가족 그룹
export interface Family {
  id: string;
  name: string;
  inviteCode: string;
  createdAt: string;
}

// 음성 녹음
export interface VoiceRecord {
  id: string;
  userId: string;
  familyId: string;
  audioUrl: string;
  transcript: string | null; // STT 결과
  summary: string | null; // AI 요약
  duration: number; // 초 단위
  createdAt: string;
  isShared: boolean;
}

// 녹음 상태
export type RecordingStatus = 'idle' | 'recording' | 'processing' | 'completed' | 'error';

// 온보딩 상태
export interface OnboardingState {
  step: number;
  role: 'parent' | 'child' | null;
  familyCode: string | null;
  reminderTime: string | null;
}

// 네비게이션 타입
export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
  Recording: undefined;
  AlbumDetail: { recordId: string };
  Settings: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Album: undefined;
  Family: undefined;
  Settings: undefined;
};
