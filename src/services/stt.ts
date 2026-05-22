import * as FileSystem from 'expo-file-system';
import { API_CONFIG } from '../constants';

interface ClovaSpeechResponse {
  result: string;
  text: string;
  confidence: number;
  segments: Array<{
    start: number;
    end: number;
    text: string;
    confidence: number;
  }>;
}

export const transcribeAudio = async (audioUri: string): Promise<string> => {
  // 파일을 base64로 읽기
  const base64Audio = await FileSystem.readAsStringAsync(audioUri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  // Clova Speech API 호출
  const response = await fetch(API_CONFIG.clovaSpeechUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/octet-stream',
      'X-CLOVASPEECH-API-KEY': API_CONFIG.clovaSpeechSecretKey,
    },
    body: base64Audio,
  });

  if (!response.ok) {
    throw new Error('STT 변환에 실패했습니다');
  }

  const result: ClovaSpeechResponse = await response.json();

  if (result.result !== 'COMPLETED') {
    throw new Error('음성 인식에 실패했습니다');
  }

  return result.text;
};

// Claude API를 통한 요약 생성
export const generateSummary = async (transcript: string): Promise<string> => {
  // Supabase Edge Function을 통해 Claude API 호출
  // (API 키 보안을 위해 서버사이드에서 처리)
  const response = await fetch(
    `${API_CONFIG.supabaseUrl}/functions/v1/summarize`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_CONFIG.supabaseAnonKey}`,
      },
      body: JSON.stringify({ transcript }),
    }
  );

  if (!response.ok) {
    throw new Error('요약 생성에 실패했습니다');
  }

  const { summary } = await response.json();
  return summary;
};
