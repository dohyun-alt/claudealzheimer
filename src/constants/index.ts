// 앱 테마 색상 (노인 친화적 - 고대비, 큰 터치 영역)
export const COLORS = {
  primary: '#FF6B35', // 따뜻한 오렌지 - 활력
  primaryLight: '#FFE4D9',
  secondary: '#2D5016', // 자연 녹색 - 안정
  secondaryLight: '#E8F5E0',
  background: '#FFFAF5', // 따뜻한 흰색
  surface: '#FFFFFF',
  text: '#1A1A1A', // 높은 대비
  textSecondary: '#4A4A4A',
  textLight: '#808080',
  error: '#D32F2F',
  success: '#388E3C',
  border: '#E0E0E0',
  disabled: '#BDBDBD',
};

// 노인 친화적 폰트 사이즈
export const FONT_SIZES = {
  xs: 14,
  sm: 16,
  md: 20, // 기본
  lg: 24,
  xl: 28,
  xxl: 36,
  title: 42,
};

// 터치 영역 (최소 48dp, 권장 56dp+)
export const TOUCH_SIZES = {
  min: 48,
  default: 56,
  large: 72,
  xlarge: 100,
};

// 간격
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// 녹음 설정
export const RECORDING_CONFIG = {
  maxDuration: 300, // 5분
  sampleRate: 44100,
  numberOfChannels: 1,
  bitRate: 128000,
};

// 리마인더 기본 시간
export const DEFAULT_REMINDER_TIMES = [
  { label: '아침 9시', value: '09:00' },
  { label: '점심 12시', value: '12:00' },
  { label: '오후 3시', value: '15:00' },
  { label: '저녁 7시', value: '19:00' },
];

// 온보딩 질문 프롬프트 (부모님용)
export const CONVERSATION_PROMPTS = [
  '오늘 아침에 뭐 드셨어요?',
  '요즘 날씨가 어때요?',
  '어제 뭐 하셨어요?',
  '좋아하는 음식이 뭐예요?',
  '오늘 기분이 어떠세요?',
  '젊었을 때 가장 즐거웠던 기억은?',
  '손주들한테 해주고 싶은 이야기가 있으세요?',
];

// API 엔드포인트
export const API_CONFIG = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || '',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
  clovaSpeechUrl: 'https://clovaspeech-gw.ncloud.com/recog/v1/stt',
  clovaSpeechSecretKey: process.env.EXPO_PUBLIC_CLOVA_SECRET || '',
};
