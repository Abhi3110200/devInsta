import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type PodiumEntry = {
  rank: number;
  handle: string;
  initials: string;
  avatarColor: string;
  avatarSize: number;
  pedestalColor: string;
  pedestalHeight: number;
  points: string;
  delay: number;
};

type RankedEntry = {
  rank: number;
  handle: string;
  displayName: string;
  initials: string;
  avatarColor: string;
  points: string;
  isCurrentUser?: boolean;
};

const PODIUM: PodiumEntry[] = [
  {
    rank: 2,
    handle: 'meera.ui',
    initials: 'MI',
    avatarColor: '#F46D7A',
    avatarSize: 48,
    pedestalColor: '#5EEAD4',
    pedestalHeight: 112,
    points: '920 pts',
    delay: 120,
  },
  {
    rank: 1,
    handle: 'rohan.dev',
    initials: 'RK',
    avatarColor: '#5EEAD4',
    avatarSize: 60,
    pedestalColor: Colors.accent,
    pedestalHeight: 148,
    points: '1,040 pts',
    delay: 40,
  },
  {
    rank: 3,
    handle: 'kabir.ml',
    initials: 'KB',
    avatarColor: '#9580FF',
    avatarSize: 48,
    pedestalColor: '#F86E87',
    pedestalHeight: 90,
    points: '870 pts',
    delay: 200,
  },
];

const RANKED_ROWS: RankedEntry[] = [
  {
    rank: 4,
    handle: 'neha.dev',
    displayName: 'neha.dev',
    initials: 'NP',
    avatarColor: '#FBC057',
    points: '810 pts',
  },
  {
    rank: 5,
    handle: 'dev.sample',
    displayName: 'dev.sample',
    initials: 'DV',
    avatarColor: '#5EEAD4',
    points: '760 pts',
  },
  {
    rank: 12,
    handle: 'aisha.codes',
    displayName: 'You',
    initials: 'AS',
    avatarColor: Colors.accent,
    points: '420 pts',
    isCurrentUser: true,
  },
];

export default function LeaderboardScreen() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/challenges');
    }
  };

  const handleOpenProfile = (handle: string, isCurrentUser?: boolean) => {
    if (isCurrentUser) {
      router.navigate('/profile');
      return;
    }
    router.push({ pathname: '/user/[handle]', params: { handle } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Leaderboard" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Top 3 podium */}
          <View style={styles.podiumRow}>
            {PODIUM.map((entry) => (
              <Animated.View
                key={entry.rank}
                entering={FadeInUp.springify().delay(entry.delay)}
                style={styles.podiumColumn}
              >
                <Pressable
                  style={({ pressed }) => [
                    styles.podiumProfile,
                    pressed && styles.pressed,
                  ]}
                  onPress={() => handleOpenProfile(entry.handle)}
                >
                  <Avatar
                    initials={entry.initials}
                    backgroundColor={entry.avatarColor}
                    size={entry.avatarSize}
                  />
                  <Text style={styles.podiumHandle} numberOfLines={1}>
                    {entry.handle}
                  </Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.pedestal,
                    {
                      height: entry.pedestalHeight,
                      backgroundColor: entry.pedestalColor,
                    },
                    pressed && styles.pressed,
                  ]}
                  onPress={() => handleOpenProfile(entry.handle)}
                >
                  <Text style={styles.pedestalRank}>{entry.rank}</Text>
                  <Text style={styles.pedestalPoints}>{entry.points}</Text>
                </Pressable>
              </Animated.View>
            ))}
          </View>

          {/* Ranked rows */}
          <View style={styles.list}>
            {RANKED_ROWS.map((row) => (
              <Pressable
                key={row.rank}
                style={({ pressed }) => [
                  styles.rankCard,
                  row.isCurrentUser && styles.rankCardCurrent,
                  pressed && styles.rankCardPressed,
                ]}
                onPress={() =>
                  handleOpenProfile(row.handle, row.isCurrentUser)
                }
              >
                <View style={styles.rankLeft}>
                  <Text style={styles.rankNumber}>{row.rank}</Text>
                  <Avatar
                    initials={row.initials}
                    backgroundColor={row.avatarColor}
                    size={38}
                  />
                  <Text style={styles.rankHandle}>{row.displayName}</Text>
                </View>

                <Text style={styles.rankPoints}>{row.points}</Text>
              </Pressable>
            ))}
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
    paddingTop: 10,
    paddingBottom: 32,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 18,
  },

  // Podium
  podiumRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    paddingTop: 8,
  },
  podiumColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 10,
  },
  podiumProfile: {
    alignItems: 'center',
    gap: 8,
  },
  podiumHandle: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  pedestal: {
    width: '100%',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  pedestalRank: {
    color: Colors.accentText,
    fontSize: 26,
    fontWeight: '800',
  },
  pedestalPoints: {
    color: Colors.accentText,
    fontSize: 12,
    fontWeight: '600',
  },

  // Ranked rows
  list: {
    gap: 12,
  },
  rankCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rankCardCurrent: {
    borderColor: Colors.accent,
    backgroundColor: '#131914',
  },
  rankCardPressed: {
    backgroundColor: Colors.surfacePressed,
  },
  rankLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rankNumber: {
    width: 22,
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
  },
  rankHandle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  rankPoints: {
    color: Colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.85,
  },
});
