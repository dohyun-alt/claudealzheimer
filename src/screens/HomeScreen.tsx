import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONT_SIZES, SPACING, CONVERSATION_PROMPTS } from '../constants';
import { RecordButton } from '../components/RecordButton';
import { Button } from '../components/Button';
import { useRecording } from '../hooks/useRecording';
import { RootStackParamList } from '../types';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Main'>;
};

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [currentPrompt, setCurrentPrompt] = useState('');
  const {
    status,
    duration,
    audioUri,
    startRecording,
    stopRecording,
    resetRecording,
  } = useRecording();

  useEffect(() => {
    // 랜덤 대화 주제 선택
    const randomIndex = Math.floor(Math.random() * CONVERSATION_PROMPTS.length);
    setCurrentPrompt(CONVERSATION_PROMPTS[randomIndex]);
  }, []);

  const handleRecordPress = async () => {
    try {
      if (status === 'idle') {
        await startRecording();
      } else if (status === 'recording') {
        const uri = await stopRecording();
        if (uri) {
          // TODO: STT 처리 및 저장
          Alert.alert(
            '녹음 완료!',
            '목소리가 저장되었어요. 가족들에게 공유할까요?',
            [
              { text: '나중에', onPress: resetRecording },
              {
                text: '공유하기',
                onPress: () => {
                  // TODO: 공유 로직
                  resetRecording();
                },
              },
            ]
          );
        }
      }
    } catch (error) {
      Alert.alert('오류', '녹음에 실패했어요. 다시 시도해주세요.');
    }
  };

  const refreshPrompt = () => {
    const randomIndex = Math.floor(Math.random() * CONVERSATION_PROMPTS.length);
    setCurrentPrompt(CONVERSATION_PROMPTS[randomIndex]);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '좋은 아침이에요';
    if (hour < 18) return '좋은 오후에요';
    return '좋은 저녁이에요';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>{getGreeting()} 👋</Text>
        <Text style={styles.headerTitle}>목소리 앨범</Text>
      </View>

      <View style={styles.promptContainer}>
        <Text style={styles.promptLabel}>오늘의 이야기 주제</Text>
        <View style={styles.promptCard}>
          <Text style={styles.promptText}>{currentPrompt}</Text>
        </View>
        <Button
          title="다른 주제"
          variant="outline"
          onPress={refreshPrompt}
          style={styles.refreshButton}
        />
      </View>

      <View style={styles.recordContainer}>
        <RecordButton
          status={status}
          duration={duration}
          onPress={handleRecordPress}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          오늘도 소중한 이야기를 들려주세요
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  greeting: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  headerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.text,
  },
  promptContainer: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  promptLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  promptCard: {
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 20,
    padding: SPACING.xl,
    marginBottom: SPACING.md,
  },
  promptText: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.secondary,
    textAlign: 'center',
    lineHeight: FONT_SIZES.xl * 1.4,
  },
  refreshButton: {
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
  },
  recordContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
    alignItems: 'center',
  },
  footerText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
    textAlign: 'center',
  },
});
