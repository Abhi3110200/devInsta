import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MessageThreadCard } from '@/components/MessageThreadCard';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type MessageThread = {
  id: string;
  initials: string;
  avatarColor: string;
  handle: string;
  preview: string;
  timeAgo: string;
  unreadCount: number;
};

const INITIAL_THREADS: MessageThread[] = [
  {
    id: 't-rohan',
    initials: 'RK',
    avatarColor: '#5EEAD4',
    handle: 'rohan.dev',
    preview: 'Sending you the snippet now',
    timeAgo: '2 m',
    unreadCount: 2,
  },
  {
    id: 't-meera',
    initials: 'MI',
    avatarColor: '#F46D7A',
    handle: 'meera.ui',
    preview: 'That transition looks smooth',
    timeAgo: '1 h',
    unreadCount: 0,
  },
  {
    id: 't-kabir',
    initials: 'KB',
    avatarColor: '#9580FF',
    handle: 'kabir.ml',
    preview: 'Can you review my model card?',
    timeAgo: '4 h',
    unreadCount: 0,
  },
  {
    id: 't-neha',
    initials: 'NP',
    avatarColor: '#FBC057',
    handle: 'neha.dev',
    preview: 'Shared a reel',
    timeAgo: 'Mon',
    unreadCount: 0,
  },
];

export default function MessagesScreen() {
  const [threads, setThreads] = useState<MessageThread[]>(INITIAL_THREADS);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/feed');
    }
  };

  const handleOpenThread = (thread: MessageThread) => {
    setThreads((prev) =>
      prev.map((item) =>
        item.id === thread.id ? { ...item, unreadCount: 0 } : item
      )
    );
    router.push({
      pathname: '/chat/[handle]',
      params: { handle: thread.handle },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Messages" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {threads.map((thread) => (
            <MessageThreadCard
              key={thread.id}
              initials={thread.initials}
              avatarColor={thread.avatarColor}
              handle={thread.handle}
              preview={thread.preview}
              timeAgo={thread.timeAgo}
              unreadCount={thread.unreadCount}
              onPress={() => handleOpenThread(thread)}
            />
          ))}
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
});
