import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
  Share,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../constants';
import { Button } from '../components/Button';

interface FamilyMember {
  id: string;
  name: string;
  role: 'parent' | 'child';
  lastActive: string;
  recordCount: number;
}

// 임시 데이터
const MOCK_MEMBERS: FamilyMember[] = [
  {
    id: '1',
    name: '어머니',
    role: 'parent',
    lastActive: '2024-01-15T10:30:00Z',
    recordCount: 15,
  },
  {
    id: '2',
    name: '딸 수진',
    role: 'child',
    lastActive: '2024-01-15T09:00:00Z',
    recordCount: 0,
  },
  {
    id: '3',
    name: '아들 민수',
    role: 'child',
    lastActive: '2024-01-14T20:00:00Z',
    recordCount: 0,
  },
];

export const FamilyScreen: React.FC = () => {
  const [members] = useState<FamilyMember[]>(MOCK_MEMBERS);
  const familyCode = '123456';

  const formatLastActive = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffHours < 1) return '방금 전';
    if (diffHours < 24) return `${diffHours}시간 전`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}일 전`;
  };

  const handleInvite = async () => {
    try {
      await Share.share({
        message: `우리 가족 목소리 앨범에 초대합니다!\n\n가족 코드: ${familyCode}\n\n앱 다운로드: [앱스토어 링크]`,
      });
    } catch (error) {
      console.error('공유 실패:', error);
    }
  };

  const renderMember = ({ item }: { item: FamilyMember }) => (
    <View style={styles.memberCard}>
      <View style={styles.memberAvatar}>
        <Text style={styles.avatarEmoji}>
          {item.role === 'parent' ? '👴' : '👨'}
        </Text>
      </View>
      <View style={styles.memberInfo}>
        <Text style={styles.memberName}>{item.name}</Text>
        <Text style={styles.memberRole}>
          {item.role === 'parent' ? '부모님' : '자녀'}
        </Text>
        <Text style={styles.memberLastActive}>
          마지막 활동: {formatLastActive(item.lastActive)}
        </Text>
      </View>
      {item.role === 'parent' && (
        <View style={styles.recordBadge}>
          <Text style={styles.recordCount}>{item.recordCount}</Text>
          <Text style={styles.recordLabel}>녹음</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>우리 가족</Text>
      </View>

      <View style={styles.codeSection}>
        <Text style={styles.codeLabel}>가족 코드</Text>
        <View style={styles.codeContainer}>
          <Text style={styles.codeText}>{familyCode}</Text>
        </View>
        <Button
          title="가족 초대하기"
          onPress={handleInvite}
          size="large"
          style={styles.inviteButton}
        />
      </View>

      <View style={styles.membersSection}>
        <Text style={styles.sectionTitle}>가족 구성원</Text>
        <FlatList
          data={members}
          renderItem={renderMember}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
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
  headerTitle: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: '800',
    color: COLORS.text,
  },
  codeSection: {
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.lg,
    borderRadius: 20,
    padding: SPACING.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  codeLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  codeContainer: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xxl,
    marginBottom: SPACING.lg,
  },
  codeText: {
    fontSize: FONT_SIZES.title,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 6,
  },
  inviteButton: {
    width: '100%',
  },
  membersSection: {
    flex: 1,
    marginTop: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.md,
  },
  listContent: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  memberAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarEmoji: {
    fontSize: 28,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  memberRole: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '500',
    marginBottom: SPACING.xs,
  },
  memberLastActive: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textLight,
  },
  recordBadge: {
    alignItems: 'center',
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 12,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  recordCount: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '800',
    color: COLORS.secondary,
  },
  recordLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.secondary,
  },
});
