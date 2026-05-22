import React from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../constants';
import { RecordingStatus } from '../types';

interface RecordButtonProps {
  status: RecordingStatus;
  duration: number;
  onPress: () => void;
}

export const RecordButton: React.FC<RecordButtonProps> = ({
  status,
  duration,
  onPress,
}) => {
  const isRecording = status === 'recording';

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          isRecording && styles.buttonRecording,
        ]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={[
          styles.innerCircle,
          isRecording && styles.innerCircleRecording,
        ]}>
          {isRecording ? (
            <View style={styles.stopIcon} />
          ) : (
            <View style={styles.micIcon}>
              <Text style={styles.micEmoji}>🎙️</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>

      <Text style={styles.statusText}>
        {status === 'idle' && '눌러서 녹음 시작'}
        {status === 'recording' && formatDuration(duration)}
        {status === 'processing' && '처리 중...'}
        {status === 'completed' && '녹음 완료!'}
        {status === 'error' && '오류 발생'}
      </Text>

      {isRecording && (
        <Text style={styles.hintText}>
          다시 누르면 녹음 종료
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonRecording: {
    backgroundColor: '#FFE0E0',
  },
  innerCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircleRecording: {
    backgroundColor: '#E53935',
  },
  stopIcon: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
  },
  micIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  micEmoji: {
    fontSize: 60,
  },
  statusText: {
    marginTop: SPACING.lg,
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
  },
  hintText: {
    marginTop: SPACING.sm,
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
});
