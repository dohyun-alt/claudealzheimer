import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { API_CONFIG } from '../constants';

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => {
    return SecureStore.getItemAsync(key);
  },
  setItem: (key: string, value: string) => {
    SecureStore.setItemAsync(key, value);
  },
  removeItem: (key: string) => {
    SecureStore.deleteItemAsync(key);
  },
};

export const supabase = createClient(
  API_CONFIG.supabaseUrl,
  API_CONFIG.supabaseAnonKey,
  {
    auth: {
      storage: ExpoSecureStoreAdapter,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);

// 가족 코드 생성 (6자리 숫자)
export const generateFamilyCode = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// 가족 생성 (자녀가 생성)
export const createFamily = async (userId: string, familyName: string) => {
  const inviteCode = generateFamilyCode();

  const { data: family, error: familyError } = await supabase
    .from('families')
    .insert({
      name: familyName,
      invite_code: inviteCode,
      created_by: userId,
    })
    .select()
    .single();

  if (familyError) throw familyError;

  // 사용자의 family_id 업데이트
  const { error: userError } = await supabase
    .from('users')
    .update({ family_id: family.id })
    .eq('id', userId);

  if (userError) throw userError;

  return family;
};

// 가족 참여 (부모가 코드로 참여)
export const joinFamily = async (userId: string, inviteCode: string) => {
  const { data: family, error: familyError } = await supabase
    .from('families')
    .select()
    .eq('invite_code', inviteCode)
    .single();

  if (familyError) throw new Error('가족 코드를 찾을 수 없습니다');

  const { error: userError } = await supabase
    .from('users')
    .update({ family_id: family.id })
    .eq('id', userId);

  if (userError) throw userError;

  return family;
};

// 녹음 저장
export const saveVoiceRecord = async (
  userId: string,
  familyId: string,
  audioBlob: Blob,
  duration: number
) => {
  const fileName = `${userId}/${Date.now()}.m4a`;

  // 오디오 파일 업로드
  const { data: uploadData, error: uploadError } = await supabase.storage
    .from('voice-records')
    .upload(fileName, audioBlob, {
      contentType: 'audio/m4a',
    });

  if (uploadError) throw uploadError;

  // 녹음 레코드 생성
  const { data: record, error: recordError } = await supabase
    .from('voice_records')
    .insert({
      user_id: userId,
      family_id: familyId,
      audio_url: uploadData.path,
      duration,
      is_shared: true,
    })
    .select()
    .single();

  if (recordError) throw recordError;

  return record;
};

// 녹음 목록 조회
export const getVoiceRecords = async (familyId: string) => {
  const { data, error } = await supabase
    .from('voice_records')
    .select(`
      *,
      user:users(name)
    `)
    .eq('family_id', familyId)
    .eq('is_shared', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

// STT 결과 업데이트
export const updateTranscript = async (recordId: string, transcript: string) => {
  const { error } = await supabase
    .from('voice_records')
    .update({ transcript })
    .eq('id', recordId);

  if (error) throw error;
};

// AI 요약 업데이트
export const updateSummary = async (recordId: string, summary: string) => {
  const { error } = await supabase
    .from('voice_records')
    .update({ summary })
    .eq('id', recordId);

  if (error) throw error;
};
