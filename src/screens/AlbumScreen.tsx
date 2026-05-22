import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../constants';
import { VoiceRecord } from '../types';

// 임시 데이터
const MOCK_RECORDS: VoiceRecord[] = [
  {
    id: '1',
    userId: 'user1',
    familyId: 'family1',
    audioUrl: 'audio1.m4a',
    transcript: '오늘 아침에 미역국을 먹었어. 네 생일이라서 내가 직접 끓였지. 예전에 너 어릴 때 생일마다 미역국 끓여줬던 게 생각나네.',
    summary: '자녀의 생일을 기억하며 미역국을 끓인 이야기',
    duration: 45,
    createdAt: '2024-01-15T09:30:00Z',
    isShared: true,
  },
  {
    id: '2',
    userId: 'user1',
    familyId: 'family1',
    audioUrl: 'audio2.m4a',
    transcript: '오늘 날씨가 좋아서 공원에 산책 갔다 왔어. 벚꽃이 피었더라고. 네 아버지랑 처음 만났던 곳이 벚꽃 피는 공원이었는데...',
    summary: '공원 산책과 남편과의 추억 회상',
    duration: 62,
    createdAt: '2024-01-14T15:20:00Z',
    isShared: true,
  },
  {
    id: '3',
    userId: 'user1',
    familyId: 'family1',
    audioUrl: 'audio3.m4a',
    transcript: '손주 민서가 전화했어. 학교에서 상 받았다고 자랑하더라. 우리 민서 참 착하지.',
    summary: '손주의 학교 소식을 듣고 기뻐함',
    duration: 30,
    createdAt: '2024-01-13T19:45:00Z',
    isShared: true,
  },
];

export const AlbumScreen: React.FC = () => {
  const [records] = useState<VoiceRecord[]>(MOCK_RECORDS);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return '오늘';
    if (diffDays === 1) return '어제';
    if (diffDays < 7) return `${diffDays}일 전`;

    return `${date.getMonth() + 1}월 ${date.getDate()}일`;
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlay = (recordId: string) => {
    if (playingId === recordId) {
      setPlayingId(null);
    } else {
      setPlayingId(recordId);
      // TODO: 실제 오디오 재생 로직
    }
  };

  const renderRecord = ({ item }: { item: VoiceRecord }) => (
    <View style={styles.recordCard}>
      <View style={styles.recordHeader}>
        <Text style={styles.recordDate}>{formatDate(item.createdAt)}</Text>
        <Text style={styles.recordDuration}>{formatDuration(item.duration)}</Text>
      </View>

      <TouchableOpacity
        style={styles.playButton}
        onPress={() => handlePlay(item.id)}
      >
        <Text style={styles.playIcon}>
          {playingId === item.id ? '⏸️' : '▶️'}
        </Text>
        <Text style={styles.playText}>
          {playingId === item.id ? '재생 중' : '재생하기'}
        </Text>
      </TouchableOpacity>

      {item.summary && (
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryLabel}>요약</Text>
          <Text style={styles.summaryText}>{item.summary}</Text>
        </View>
      )}

      {item.transcript && (
        <View style={styles.transcriptContainer}>
          <Text style={styles.transcriptLabel}>전체 내용</Text>
          <Text style={styles.transcriptText} numberOfLines={3}>
            {item.transcript}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>목소리 앨범</Text>
        <Text style={styles.headerSubtitle}>
          {records.length}개의 소중한 이야기
        </Text>
      </View>

      <FlatList
        data={records}
        renderItem={renderRecord}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🎙️</Text>
            <Text style={styles.emptyText}>
              아직 녹음이 없어요{'\n'}첫 번째 이야기를 들려주세요
            </Text>
          </View>
        }
      />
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
  headerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.text,
  },
  headerSubtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  listContent: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  recordCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: SPACING.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  recordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  recordDate: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
  },
  recordDuration: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  playIcon: {
    fontSize: 24,
    marginRight: SPACING.sm,
  },
  playText: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.primary,
  },
  summaryContainer: {
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  summaryLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.secondary,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  summaryText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    lineHeight: FONT_SIZES.md * 1.4,
  },
  transcriptContainer: {
    paddingTop: SPACING.sm,
  },
  transcriptLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  transcriptText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: FONT_SIZES.sm * 1.4,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl * 2,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  emptyText: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: FONT_SIZES.lg * 1.5,
  },
});
