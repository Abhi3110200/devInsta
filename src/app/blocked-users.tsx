import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type BlockedAccount = {
  id: string;
  handle: string;
  initials: string;
  avatarColor: string;
  blockedOn: string;
};

const INITIAL_BLOCKED: BlockedAccount[] = [
  {
    id: 'b-1',
    handle: 'spam.bot99',
    initials: 'SB',
    avatarColor: '#F86E87',
    blockedOn: 'Blocked 3 days ago',
  },
  {
    id: 'b-2',
    handle: 'crypto.promo',
    initials: 'CP',
    avatarColor: '#FBC057',
    blockedOn: 'Blocked last week',
  },
];

export default function BlockedUsersScreen() {
  const [blocked, setBlocked] = useState<BlockedAccount[]>(INITIAL_BLOCKED);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/settings');
    }
  };

  const handleUnblock = (id: string) => {
    setBlocked((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Blocked users" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {blocked.length > 0 ? (
            blocked.map((user) => (
              <View key={user.id} style={styles.card}>
                <View style={styles.userLeft}>
                  <Avatar
                    initials={user.initials}
                    backgroundColor={user.avatarColor}
                    size={42}
                  />
                  <View style={styles.userInfo}>
                    <Text style={styles.handle}>{user.handle}</Text>
                    <Text style={styles.meta}>{user.blockedOn}</Text>
                  </View>
                </View>

                <Pressable
                  style={({ pressed }) => [
                    styles.unblockButton,
                    pressed && styles.pressed,
                  ]}
                  onPress={() => handleUnblock(user.id)}
                >
                  <Text style={styles.unblockText}>Unblock</Text>
                </Pressable>
              </View>
            ))
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>No blocked accounts</Text>
              <Text style={styles.emptySubtitle}>
                Accounts you block from posts or profiles will appear here.
              </Text>
            </View>
          )}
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
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    padding: 14,
    gap: 12,
  },
  userLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  userInfo: {
    gap: 2,
    flex: 1,
  },
  handle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  meta: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  unblockButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#1B1F2C',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  unblockText: {
    color: Colors.textPrimary,
    fontSize: 12.5,
    fontWeight: '600',
  },
  emptyCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  emptySubtitle: {
    color: Colors.textMuted,
    fontSize: 13.5,
    textAlign: 'center',
    lineHeight: 20,
  },
  pressed: {
    opacity: 0.8,
  },
});
