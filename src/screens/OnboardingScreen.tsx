import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONT_SIZES, SPACING, DEFAULT_REMINDER_TIMES } from '../constants';
import { Button } from '../components/Button';
import { RootStackParamList, OnboardingState } from '../types';

type OnboardingScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Onboarding'>;
};

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  const [state, setState] = useState<OnboardingState>({
    step: 1,
    role: null,
    familyCode: null,
    reminderTime: null,
  });
  const [inputCode, setInputCode] = useState('');
  const [userName, setUserName] = useState('');

  const handleRoleSelect = (role: 'parent' | 'child') => {
    setState((prev) => ({ ...prev, role, step: 2 }));
  };

  const handleCodeSubmit = () => {
    if (inputCode.length === 6) {
      setState((prev) => ({ ...prev, familyCode: inputCode, step: 3 }));
    }
  };

  const handleTimeSelect = (time: string) => {
    setState((prev) => ({ ...prev, reminderTime: time, step: 4 }));
  };

  const handleComplete = () => {
    // TODO: 실제 가입 로직
    navigation.replace('Main');
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>반갑습니다!</Text>
      <Text style={styles.subtitle}>
        누구의 목소리를{'\n'}앨범에 담을 건가요?
      </Text>

      <View style={styles.roleContainer}>
        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => handleRoleSelect('parent')}
        >
          <Text style={styles.roleEmoji}>👴👵</Text>
          <Text style={styles.roleTitle}>부모님</Text>
          <Text style={styles.roleDesc}>내 목소리를 녹음해요</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.roleCard}
          onPress={() => handleRoleSelect('child')}
        >
          <Text style={styles.roleEmoji}>👨‍👩‍👧</Text>
          <Text style={styles.roleTitle}>자녀</Text>
          <Text style={styles.roleDesc}>부모님 목소리를 들어요</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderStep2Parent = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>가족과 연결해요</Text>
      <Text style={styles.subtitle}>
        자녀에게 받은{'\n'}6자리 코드를 입력하세요
      </Text>

      <TextInput
        style={styles.codeInput}
        value={inputCode}
        onChangeText={setInputCode}
        placeholder="000000"
        placeholderTextColor={COLORS.textLight}
        keyboardType="number-pad"
        maxLength={6}
      />

      <Button
        title="연결하기"
        onPress={handleCodeSubmit}
        size="large"
        disabled={inputCode.length !== 6}
        style={styles.button}
      />
    </View>
  );

  const renderStep2Child = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>가족 만들기</Text>
      <Text style={styles.subtitle}>
        이 코드를 부모님께{'\n'}알려주세요
      </Text>

      <View style={styles.codeDisplay}>
        <Text style={styles.generatedCode}>123456</Text>
      </View>

      <Text style={styles.codeHint}>
        부모님이 이 코드를 입력하면 연결됩니다
      </Text>

      <Button
        title="부모님이 입력했어요"
        onPress={() => setState((prev) => ({ ...prev, step: 3 }))}
        size="large"
        style={styles.button}
      />
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>알림 시간 설정</Text>
      <Text style={styles.subtitle}>
        {state.role === 'parent'
          ? '언제 녹음 알림을\n받고 싶으세요?'
          : '부모님 녹음 알림을\n언제 보낼까요?'}
      </Text>

      <View style={styles.timeContainer}>
        {DEFAULT_REMINDER_TIMES.map((time) => (
          <TouchableOpacity
            key={time.value}
            style={[
              styles.timeCard,
              state.reminderTime === time.value && styles.timeCardSelected,
            ]}
            onPress={() => handleTimeSelect(time.value)}
          >
            <Text
              style={[
                styles.timeText,
                state.reminderTime === time.value && styles.timeTextSelected,
              ]}
            >
              {time.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep4 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>이름을 알려주세요</Text>
      <Text style={styles.subtitle}>
        가족들에게 어떻게{'\n'}불리고 싶으세요?
      </Text>

      <TextInput
        style={styles.nameInput}
        value={userName}
        onChangeText={setUserName}
        placeholder={state.role === 'parent' ? '예: 어머니, 할머니' : '예: 딸, 큰아들'}
        placeholderTextColor={COLORS.textLight}
      />

      <Button
        title="시작하기"
        onPress={handleComplete}
        size="xlarge"
        disabled={!userName.trim()}
        style={styles.button}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {state.step === 1 && renderStep1()}
        {state.step === 2 && state.role === 'parent' && renderStep2Parent()}
        {state.step === 2 && state.role === 'child' && renderStep2Child()}
        {state.step === 3 && renderStep3()}
        {state.step === 4 && renderStep4()}
      </ScrollView>

      {state.step > 1 && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setState((prev) => ({ ...prev, step: prev.step - 1 }))}
        >
          <Text style={styles.backText}>← 이전</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: SPACING.xl,
  },
  stepContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZES.title,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  subtitle: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: FONT_SIZES.lg * 1.5,
    marginBottom: SPACING.xxl,
  },
  roleContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  roleCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  roleEmoji: {
    fontSize: 48,
    marginBottom: SPACING.md,
  },
  roleTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  roleDesc: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  codeInput: {
    width: '100%',
    height: 80,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    fontSize: FONT_SIZES.title,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 8,
    color: COLORS.text,
    marginBottom: SPACING.xl,
  },
  codeDisplay: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.xxl,
    marginBottom: SPACING.md,
  },
  generatedCode: {
    fontSize: FONT_SIZES.title,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 8,
  },
  codeHint: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  timeContainer: {
    width: '100%',
    gap: SPACING.md,
  },
  timeCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  timeCardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  timeText: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  timeTextSelected: {
    color: COLORS.primary,
  },
  nameInput: {
    width: '100%',
    height: 70,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    fontSize: FONT_SIZES.lg,
    textAlign: 'center',
    color: COLORS.text,
    marginBottom: SPACING.xl,
  },
  button: {
    width: '100%',
    marginTop: SPACING.md,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: SPACING.lg,
    padding: SPACING.md,
  },
  backText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.primary,
    fontWeight: '600',
  },
});
