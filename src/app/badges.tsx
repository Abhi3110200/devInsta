import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

const STREAK_DAYS = ['W', 'T', 'F', 'S', 'S', 'M', 'T'];

type BadgeItem = {
  id: string;
  label: string;
  earned: boolean;
  color: string;
  icon: 'sparkles' | 'play' | 'help' | 'reviewer' | 'trophy' | 'mentor';
};

const BADGES: BadgeItem[] = [
  {
    id: 'b-1',
    label: 'First post',
    earned: true,
    color: Colors.accent,
    icon: 'sparkles',
  },
  {
    id: 'b-2',
    label: 'Reel star',
    earned: true,
    color: '#5EEAD4',
    icon: 'play',
  },
  {
    id: 'b-3',
    label: 'Helper',
    earned: true,
    color: '#FBC057',
    icon: 'help',
  },
  {
    id: 'b-4',
    label: 'Reviewer',
    earned: true,
    color: '#9580FF',
    icon: 'reviewer',
  },
  {
    id: 'b-5',
    label: 'Challenger',
    earned: false,
    color: '#1B1F2C',
    icon: 'trophy',
  },
  {
    id: 'b-6',
    label: 'Mentor',
    earned: false,
    color: '#1B1F2C',
    icon: 'mentor',
  },
];

function BadgeIcon({ icon, earned }: { icon: BadgeItem['icon']; earned: boolean }) {
  const color = earned ? Colors.accentText : Colors.textMuted;
  switch (icon) {
    case 'sparkles':
      return <Ionicons name="sparkles-outline" size={24} color={color} />;
    case 'play':
      return <Feather name="play-circle" size={24} color={color} />;
    case 'help':
      return <Feather name="help-circle" size={24} color={color} />;
    case 'reviewer':
      return <Feather name="message-circle" size={24} color={color} />;
    case 'trophy':
      return <Ionicons name="trophy-outline" size={23} color={color} />;
    case 'mentor':
      return <Feather name="users" size={22} color={color} />;
  }
}

export default function BadgesScreen() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/profile');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Badges" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* 12 day streak card */}
          <View style={styles.card}>
            <View style={styles.streakHeader}>
              <Ionicons name="flame-outline" size={30} color="#FBC057" />
              <View style={styles.streakMeta}>
                <Text style={styles.streakTitle}>12 day streak</Text>
                <Text style={styles.streakSub}>Longest streak: 31 days</Text>
              </View>
            </View>

            <View style={styles.daysRow}>
              {STREAK_DAYS.map((day, index) => (
                <View key={`${day}-${index}`} style={styles.dayCol}>
                  <View style={styles.dayCircle}>
                    <Feather
                      name="check"
                      size={15}
                      color={Colors.accentText}
                    />
                  </View>
                  <Text style={styles.dayLabel}>{day}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Next badge progress */}
          <View style={styles.card}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>Next badge: Mentor</Text>
              <Text style={styles.progressMeta}>3 of 5 sessions</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>
          </View>

          {/* Your badges 3x2 grid */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Your badges</Text>

            <View style={styles.badgesGrid}>
              {BADGES.map((badge, index) => (
                <Animated.View
                  key={badge.id}
                  entering={FadeInUp.springify().delay(index * 55)}
                  style={styles.badgeCell}
                >
                  <View
                    style={[
                      styles.badgeTile,
                      { backgroundColor: badge.color },
                      !badge.earned && styles.badgeTileLocked,
                    ]}
                  >
                    <BadgeIcon icon={badge.icon} earned={badge.earned} />
                  </View>
                  <Text style={styles.badgeName}>{badge.label}</Text>
                  <Text style={styles.badgeStatus}>
                    {badge.earned ? 'Earned' : 'Locked'}
                  </Text>
                </Animated.View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 32,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 16,
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    padding: 16,
    gap: 14,
  },
  streakHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  streakMeta: {
    gap: 2,
  },
  streakTitle: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  streakSub: {
    color: Colors.textMuted,
    fontSize: 12.5,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  dayCol: {
    alignItems: 'center',
    gap: 6,
  },
  dayCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressTitle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  progressMeta: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  progressTrack: {
    height: 7,
    borderRadius: 4,
    backgroundColor: '#232836',
    overflow: 'hidden',
  },
  progressFill: {
    width: '60%',
    height: '100%',
    borderRadius: 4,
    backgroundColor: Colors.accent,
  },
  section: {
    gap: 16,
    marginTop: 4,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 20,
  },
  badgeCell: {
    width: '33.33%',
    alignItems: 'center',
    gap: 6,
  },
  badgeTile: {
    width: 58,
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTileLocked: {
    borderWidth: 1,
    borderColor: Colors.border,
  },
  badgeName: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  badgeStatus: {
    color: Colors.textMuted,
    fontSize: 11.5,
  },
});
