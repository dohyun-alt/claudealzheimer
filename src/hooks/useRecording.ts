import { useState, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';
import * as Haptics from 'expo-haptics';
import { RecordingStatus } from '../types';
import { RECORDING_CONFIG } from '../constants';

export const useRecording = () => {
  const [status, setStatus] = useState<RecordingStatus>('idle');
  const [duration, setDuration] = useState(0);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const recordingRef = useRef<Audio.Recording | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startRecording = useCallback(async () => {
    try {
      // 권한 요청
      const { status: permissionStatus } = await Audio.requestPermissionsAsync();
      if (permissionStatus !== 'granted') {
        throw new Error('마이크 권한이 필요합니다');
      }

      // 오디오 모드 설정
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      // 녹음 시작
      const { recording } = await Audio.Recording.createAsync(
        {
          isMeteringEnabled: true,
          android: {
            extension: '.m4a',
            outputFormat: Audio.AndroidOutputFormat.MPEG_4,
            audioEncoder: Audio.AndroidAudioEncoder.AAC,
            sampleRate: RECORDING_CONFIG.sampleRate,
            numberOfChannels: RECORDING_CONFIG.numberOfChannels,
            bitRate: RECORDING_CONFIG.bitRate,
          },
          ios: {
            extension: '.m4a',
            outputFormat: Audio.IOSOutputFormat.MPEG4AAC,
            audioQuality: Audio.IOSAudioQuality.HIGH,
            sampleRate: RECORDING_CONFIG.sampleRate,
            numberOfChannels: RECORDING_CONFIG.numberOfChannels,
            bitRate: RECORDING_CONFIG.bitRate,
          },
          web: {
            mimeType: 'audio/webm',
            bitsPerSecond: RECORDING_CONFIG.bitRate,
          },
        }
      );

      recordingRef.current = recording;
      setStatus('recording');
      setDuration(0);

      // 햅틱 피드백
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      // 타이머 시작
      timerRef.current = setInterval(() => {
        setDuration((prev) => {
          const next = prev + 1;
          // 최대 시간 도달 시 자동 중지
          if (next >= RECORDING_CONFIG.maxDuration) {
            stopRecording();
          }
          return next;
        });
      }, 1000);
    } catch (error) {
      console.error('녹음 시작 실패:', error);
      setStatus('error');
      throw error;
    }
  }, []);

  const stopRecording = useCallback(async () => {
    try {
      if (!recordingRef.current) return null;

      // 타이머 정리
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      setStatus('processing');

      // 녹음 중지
      await recordingRef.current.stopAndUnloadAsync();
      const uri = recordingRef.current.getURI();
      recordingRef.current = null;

      // 오디오 모드 복원
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
      });

      // 햅틱 피드백
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      setAudioUri(uri);
      setStatus('completed');

      return uri;
    } catch (error) {
      console.error('녹음 중지 실패:', error);
      setStatus('error');
      throw error;
    }
  }, []);

  const cancelRecording = useCallback(async () => {
    try {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      if (recordingRef.current) {
        await recordingRef.current.stopAndUnloadAsync();
        recordingRef.current = null;
      }

      setStatus('idle');
      setDuration(0);
      setAudioUri(null);
    } catch (error) {
      console.error('녹음 취소 실패:', error);
    }
  }, []);

  const resetRecording = useCallback(() => {
    setStatus('idle');
    setDuration(0);
    setAudioUri(null);
  }, []);

  return {
    status,
    duration,
    audioUri,
    startRecording,
    stopRecording,
    cancelRecording,
    resetRecording,
  };
};
