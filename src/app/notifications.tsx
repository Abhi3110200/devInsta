import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  NotificationRow,
  type NotificationThumbType,
} from '@/components/NotificationRow';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type NotificationEntry = {
  id: string;
  initials: string;
  avatarColor: string;
  handle: string;
  actionText: string;
  timeAgo: string;
  thumbType?: NotificationThumbType;
  showFollowBack?: boolean;
  target:
    | { type: 'post'; id: string }
    | { type: 'comments'; id: string }
    | { type: 'user'; handle: string }
    | { type: 'reels' };
};

const TODAY_ITEMS: NotificationEntry[] = [
  {
    id: 'n-1',
    initials: 'MI',
    avatarColor: '#F46D7A',
    handle: 'meera.ui',
    actionText: 'liked your post',
    timeAgo: '5 min',
    thumbType: 'dashboard',
    target: { type: 'post', id: 'post-1' },
  },
  {
    id: 'n-2',
    initials: 'RK',
    avatarColor: '#5EEAD4',
    handle: 'rohan.dev',
    actionText: 'started following you',
    timeAgo: '20 min',
    showFollowBack: true,
    target: { type: 'user', handle: 'rohan.dev' },
  },
  {
    id: 'n-3',
    initials: 'KB',
    avatarColor: '#9580FF',
    handle: 'kabir.ml',
    actionText: 'commented: "Nice charts"',
    timeAgo: '1 h',
    thumbType: 'dashboard',
    target: { type: 'comments', id: 'post-1' },
  },
];

const WEEK_ITEMS: NotificationEntry[] = [
  {
    id: 'n-4',
    initials: 'NP',
    avatarColor: '#FBC057',
    handle: 'neha.dev',
    actionText: 'shared your reel',
    timeAgo: 'Monday',
    thumbType: 'mobile',
    target: { type: 'reels' },
  },
  {
    id: 'n-5',
    initials: 'MI',
    avatarColor: '#F46D7A',
    handle: 'meera.ui',
    actionText: 'replied to your comment',
    timeAgo: 'Sunday',
    thumbType: 'code',
    target: { type: 'comments', id: 'post-2' },
  },
];

export default function NotificationsScreen() {
  const [followingMap, setFollowingMap] = useState<Record<string, boolean>>({});

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/feed');
    }
  };

  const handleOpenTarget = (entry: NotificationEntry) => {
    switch (entry.target.type) {
      case 'post':
        router.push({ pathname: '/post/[id]', params: { id: entry.target.id } });
        break;
      case 'comments':
        router.push({
          pathname: '/comments/[id]',
          params: { id: entry.target.id },
        });
        break;
      case 'user':
        router.push({
          pathname: '/user/[handle]',
          params: { handle: entry.target.handle },
        });
        break;
      case 'reels':
        router.navigate('/reels');
        break;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Notifications" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Today */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today</Text>
            <View style={styles.todayList}>
              {TODAY_ITEMS.map((item) => (
                <NotificationRow
                  key={item.id}
                  initials={item.initials}
                  avatarColor={item.avatarColor}
                  handle={item.handle}
                  actionText={item.actionText}
                  timeAgo={item.timeAgo}
                  highlighted
                  thumbType={item.thumbType}
                  showFollowBack={item.showFollowBack}
                  isFollowing={Boolean(followingMap[item.handle])}
                  onPress={() => handleOpenTarget(item)}
                  onFollowToggle={() =>
                    setFollowingMap((prev) => ({
                      ...prev,
                      [item.handle]: !prev[item.handle],
                    }))
                  }
                />
              ))}
            </View>
          </View>

          {/* This week */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>This week</Text>
            <View style={styles.weekList}>
              {WEEK_ITEMS.map((item) => (
                <NotificationRow
                  key={item.id}
                  initials={item.initials}
                  avatarColor={item.avatarColor}
                  handle={item.handle}
                  actionText={item.actionText}
                  timeAgo={item.timeAgo}
                  thumbType={item.thumbType}
                  onPress={() => handleOpenTarget(item)}
                />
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
    gap: 24,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  todayList: {
    gap: 10,
  },
  weekList: {
    gap: 6,
  },
});
