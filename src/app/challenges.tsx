import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { Avatar } from '@/components/Avatar';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

const JOINED_AVATARS = [
  { initials: 'RK', color: '#5EEAD4' },
  { initials: 'MI', color: '#F46D7A' },
  { initials: 'KB', color: '#9580FF' },
];

const PAST_CHALLENGES = [
  {
    id: 'past-1',
    title: 'Responsive card grid',
    entries: 96,
    winner: 'meera.ui',
    badgeColor: '#5EEAD4',
  },
  {
    id: 'past-2',
    title: 'One-line utilities',
    entries: 210,
    winner: 'rohan.dev',
    badgeColor: '#F86E87',
  },
];

export default function ChallengesScreen() {
  const [joined, setJoined] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/explore');
    }
  };

  const handleJoinPress = () => {
    if (!joined) {
      setJoined(true);
      Alert.alert(
        'Challenge joined!',
        'Post a reel of 60 seconds or less with #loaderweek to enter.',
        [
          { text: 'Later', style: 'cancel' },
          { text: 'Record reel', onPress: () => router.push('/new-reel') },
        ]
      );
      return;
    }

    router.push('/new-reel');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Challenges" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Featured weekly challenge card */}
          <View style={styles.featuredCard}>
            <View style={styles.pillsRow}>
              <View style={styles.pill}>
                <Text style={styles.pillAccentText}>Weekly challenge</Text>
              </View>
              <View style={styles.pill}>
                <Text style={styles.pillText}>3 days left</Text>
              </View>
            </View>

            <Text style={styles.featuredTitle}>
              Build a loading{'\n'}animation
            </Text>

            <Text style={styles.featuredDescription}>
              Post a reel of 60 seconds or less with the tag{' '}
              <Text style={styles.hashtag}>#loaderweek</Text>.
            </Text>

            <View style={styles.joinedRow}>
              <View style={styles.avatarsRow}>
                {JOINED_AVATARS.map((item) => (
                  <Avatar
                    key={item.initials}
                    initials={item.initials}
                    backgroundColor={item.color}
                    size={30}
                  />
                ))}
              </View>
              <Text style={styles.joinedText}>
                {142 + (joined ? 1 : 0)} developers joined
              </Text>
            </View>

            <AppButton
              label={joined ? 'Submit reel entry' : 'Join challenge'}
              onPress={handleJoinPress}
            />
          </View>

          {/* View leaderboard button */}
          <Pressable
            style={({ pressed }) => [
              styles.leaderboardButton,
              pressed && styles.pressedCard,
            ]}
            onPress={() => router.push('/leaderboard')}
          >
            <Ionicons
              name="trophy-outline"
              size={18}
              color={Colors.textSecondary}
            />
            <Text style={styles.leaderboardText}>View leaderboard</Text>
          </Pressable>

          {/* Past challenges */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Past challenges</Text>

            <View style={styles.pastList}>
              {PAST_CHALLENGES.map((item) => (
                <Pressable
                  key={item.id}
                  style={({ pressed }) => [
                    styles.pastCard,
                    pressed && styles.pressedCard,
                  ]}
                  onPress={() =>
                    router.push({
                      pathname: '/user/[handle]',
                      params: { handle: item.winner },
                    })
                  }
                >
                  <View
                    style={[
                      styles.pastIconBox,
                      { backgroundColor: item.badgeColor },
                    ]}
                  >
                    <Ionicons
                      name="trophy-outline"
                      size={21}
                      color={Colors.accentText}
                    />
                  </View>

                  <View style={styles.pastContent}>
                    <Text style={styles.pastTitle}>{item.title}</Text>
                    <Text style={styles.pastMeta}>
                      {item.entries} entries · won by {item.winner}
                    </Text>
                  </View>
                </Pressable>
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

  // Featured challenge card
  featuredCard: {
    backgroundColor: '#211B4D',
    borderWidth: 1,
    borderColor: '#362C78',
    borderRadius: 22,
    padding: 18,
    gap: 14,
  },
  pillsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  pill: {
    backgroundColor: 'rgba(13, 15, 20, 0.52)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pillAccentText: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '700',
  },
  pillText: {
    color: '#F3F4F6',
    fontSize: 12,
    fontWeight: '600',
  },
  featuredTitle: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    lineHeight: 31,
    letterSpacing: -0.6,
  },
  featuredDescription: {
    color: '#D1D5DB',
    fontSize: 14,
    lineHeight: 20,
  },
  hashtag: {
    color: Colors.accent,
    fontWeight: '700',
  },
  joinedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 2,
  },
  avatarsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  joinedText: {
    color: '#D1D5DB',
    fontSize: 13,
    fontWeight: '500',
  },

  // Leaderboard button
  leaderboardButton: {
    height: 52,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  leaderboardText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  pressedCard: {
    backgroundColor: Colors.surfacePressed,
  },

  // Past challenges
  section: {
    gap: 12,
    marginTop: 4,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  pastList: {
    gap: 12,
  },
  pastCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    padding: 14,
  },
  pastIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pastContent: {
    flex: 1,
    gap: 3,
  },
  pastTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  pastMeta: {
    color: Colors.textMuted,
    fontSize: 12.5,
  },
});
