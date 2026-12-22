import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type RangeKey = '7d' | '30d';

const RANGE_DATA: Record<
  RangeKey,
  {
    views: string;
    likes: string;
    followers: string;
    bars: { day: string; value: number }[];
  }
> = {
  '7d': {
    views: '1,400',
    likes: '212',
    followers: '+18',
    bars: [
      { day: 'W', value: 120 },
      { day: 'T', value: 180 },
      { day: 'F', value: 90 },
      { day: 'S', value: 240 },
      { day: 'S', value: 310 },
      { day: 'M', value: 200 },
      { day: 'T', value: 260 },
    ],
  },
  '30d': {
    views: '5,820',
    likes: '894',
    followers: '+74',
    bars: [
      { day: 'W', value: 480 },
      { day: 'T', value: 620 },
      { day: 'F', value: 540 },
      { day: 'S', value: 780 },
      { day: 'S', value: 910 },
      { day: 'M', value: 720 },
      { day: 'T', value: 840 },
    ],
  },
};

export default function AnalyticsScreen() {
  const [range, setRange] = useState<RangeKey>('7d');
  const data = RANGE_DATA[range];
  const maxBar = Math.max(...data.bars.map((b) => b.value));

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/profile');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Analytics" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Range pills */}
          <View style={styles.rangeRow}>
            <Pressable
              style={[
                styles.rangePill,
                range === '7d' && styles.rangePillActive,
              ]}
              onPress={() => setRange('7d')}
            >
              <Text
                style={[
                  styles.rangeText,
                  range === '7d' && styles.rangeTextActive,
                ]}
              >
                Last 7 days
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.rangePill,
                range === '30d' && styles.rangePillActive,
              ]}
              onPress={() => setRange('30d')}
            >
              <Text
                style={[
                  styles.rangeText,
                  range === '30d' && styles.rangeTextActive,
                ]}
              >
                Last 30 days
              </Text>
            </Pressable>
          </View>

          {/* Summary stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{data.views}</Text>
              <Text style={styles.statLabel}>Views</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{data.likes}</Text>
              <Text style={styles.statLabel}>Likes</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{data.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          {/* Views Bar Chart card */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Views</Text>

            <View style={styles.barsRow}>
              {data.bars.map((bar, idx) => {
                const height = Math.max(
                  26,
                  Math.round((bar.value / maxBar) * 116)
                );
                return (
                  <View key={`${bar.day}-${idx}`} style={styles.barCol}>
                    <Text style={styles.barValue}>{bar.value}</Text>
                    <View style={[styles.barFill, { height }]} />
                    <Text style={styles.barDay}>{bar.day}</Text>
                  </View>
                );
              })}
            </View>
          </View>

          {/* Top posts */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top posts</Text>

            <View style={styles.postsList}>
              <Pressable
                style={({ pressed }) => [
                  styles.postCard,
                  pressed && styles.pressed,
                ]}
                onPress={() =>
                  router.push({ pathname: '/post/[id]', params: { id: 'post-2' } })
                }
              >
                <View style={styles.miniCodeThumb}>
                  {[
                    { w: '65%' as const, c: Colors.accent },
                    { w: '85%' as const, c: '#8A93A6' },
                    { w: '50%' as const, c: '#5EEAD4' },
                    { w: '70%' as const, c: '#F86E87' },
                  ].map((line, i) => (
                    <View
                      key={i}
                      style={[
                        styles.miniCodeLine,
                        { width: line.w, backgroundColor: line.c },
                      ]}
                    />
                  ))}
                </View>
                <View style={styles.postMeta}>
                  <Text style={styles.postTitle}>Debounce helper</Text>
                  <Text style={styles.postStats}>640 views · 64 likes</Text>
                </View>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.postCard,
                  pressed && styles.pressed,
                ]}
                onPress={() =>
                  router.push({ pathname: '/post/[id]', params: { id: 'post-1' } })
                }
              >
                <View style={styles.miniDashThumb}>
                  <View style={styles.miniDashTop}>
                    <View
                      style={[
                        styles.miniDashPill,
                        { backgroundColor: Colors.accent },
                      ]}
                    />
                    <View
                      style={[
                        styles.miniDashPill,
                        { backgroundColor: '#5EEAD4' },
                      ]}
                    />
                  </View>
                  <View style={styles.miniDashBottom}>
                    {[8, 12, 10, 15].map((h, i) => (
                      <View
                        key={i}
                        style={[
                          styles.miniDashBar,
                          {
                            height: h,
                            backgroundColor:
                              i === 3 ? Colors.accent : '#8B7CF6',
                          },
                        ]}
                      />
                    ))}
                  </View>
                </View>
                <View style={styles.postMeta}>
                  <Text style={styles.postTitle}>PulseBoard dashboard</Text>
                  <Text style={styles.postStats}>510 views · 128 likes</Text>
                </View>
              </Pressable>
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
  rangeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  rangePill: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  rangePillActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  rangeText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '700',
  },
  rangeTextActive: {
    color: Colors.accentText,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  chartCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    padding: 16,
    gap: 18,
  },
  chartTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 8,
    paddingTop: 6,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  barValue: {
    color: Colors.textMuted,
    fontSize: 10.5,
    fontWeight: '600',
  },
  barFill: {
    width: '100%',
    borderRadius: 6,
    backgroundColor: Colors.accent,
  },
  barDay: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  postsList: {
    gap: 10,
  },
  postCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    padding: 13,
  },
  pressed: {
    backgroundColor: Colors.surfacePressed,
  },
  miniCodeThumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#10131F',
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 7,
    justifyContent: 'center',
    gap: 4,
  },
  miniCodeLine: {
    height: 3,
    borderRadius: 1.5,
  },
  miniDashThumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#191438',
    padding: 6,
    justifyContent: 'space-between',
  },
  miniDashTop: {
    flexDirection: 'row',
    gap: 3,
  },
  miniDashPill: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  miniDashBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2.5,
  },
  miniDashBar: {
    flex: 1,
    borderRadius: 1.5,
  },
  postMeta: {
    flex: 1,
    gap: 3,
  },
  postTitle: {
    color: Colors.textPrimary,
    fontSize: 14.5,
    fontWeight: '700',
  },
  postStats: {
    color: Colors.textMuted,
    fontSize: 12,
  },
});
