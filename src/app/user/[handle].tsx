import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { Avatar } from '@/components/Avatar';
import { ProfileGridTiles } from '@/components/ProfileGridTiles';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';
import { getUserProfile } from '@/data/profiles';

export default function UserProfileScreen() {
  const { handle } = useLocalSearchParams<{ handle?: string | string[] }>();
  const normalizedHandle = Array.isArray(handle) ? handle[0] : handle;
  const profile = getUserProfile(normalizedHandle);

  const [isFollowing, setIsFollowing] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/explore');
    }
  };

  const handleMessage = () => {
    router.push({
      pathname: '/chat/[handle]',
      params: { handle: profile.handle },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title={profile.handle} onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Centered Avatar + Name + Bio */}
          <View style={styles.identityBlock}>
            <Avatar
              initials={profile.initials}
              backgroundColor={profile.avatarColor}
              size={88}
            />
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.bio}>{profile.bio}</Text>
          </View>

          {/* 3-column Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{profile.posts}</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{profile.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{profile.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>

          {/* Follow & Message actions */}
          <View style={styles.actionsRow}>
            <AppButton
              label={isFollowing ? 'Following' : 'Follow'}
              variant={isFollowing ? 'secondary' : 'primary'}
              style={styles.actionButton}
              onPress={() => setIsFollowing((prev) => !prev)}
            />
            <AppButton
              label="Message"
              variant="secondary"
              style={styles.actionButton}
              onPress={handleMessage}
            />
          </View>

          {/* 3x2 Portfolio Grid */}
          <ProfileGridTiles
            tileOrder={profile.gridTiles}
            showReelBadges={false}
          />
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
    gap: 18,
  },
  identityBlock: {
    alignItems: 'center',
    gap: 8,
    paddingTop: 4,
  },
  name: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
    marginTop: 6,
  },
  bio: {
    color: Colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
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
    letterSpacing: -0.3,
  },
  statLabel: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    height: 48,
  },
});
