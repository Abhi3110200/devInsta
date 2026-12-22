import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CodeSnippetMedia } from '@/components/CodeSnippetMedia';
import { DashboardShowcaseMedia } from '@/components/DashboardShowcaseMedia';
import { FeedHeader } from '@/components/FeedHeader';
import { FeedPostCard } from '@/components/FeedPostCard';
import { StoriesStrip, type StoryItem } from '@/components/StoriesStrip';
import { Colors } from '@/constants/colors';
import { FEED_POSTS, type FeedPost } from '@/data/posts';

const STORIES: StoryItem[] = [
  {
    id: 'story-rohan',
    label: 'rohan',
    handle: 'rohan.dev',
    initials: 'RK',
    avatarColor: '#5EEAD4',
  },
  {
    id: 'story-meera',
    label: 'meera',
    handle: 'meera.ui',
    initials: 'MI',
    avatarColor: '#F46D7A',
  },
  {
    id: 'story-kabir',
    label: 'kabir',
    handle: 'kabir.ml',
    initials: 'KB',
    avatarColor: '#9580FF',
  },
  {
    id: 'story-neha',
    label: 'neha',
    handle: 'neha.rs',
    initials: 'NP',
    avatarColor: '#FBC057',
  },
];

export default function FeedScreen() {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [viewedStories, setViewedStories] = useState<Record<string, boolean>>(
    {}
  );

  const handleToggleLike = (postId: string) => {
    setLikedIds((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };

  const handleShare = (post: FeedPost) => {
    router.push({
      pathname: '/share/[id]',
      params: { id: post.id },
    });
  };

  const handleOpenComments = (post: FeedPost) => {
    router.push({
      pathname: '/comments/[id]',
      params: { id: post.id },
    });
  };

  const handleSelectStory = (story: StoryItem) => {
    setViewedStories((prev) => ({ ...prev, [story.id]: true }));
    router.push({
      pathname: '/story/[handle]',
      params: { handle: story.handle },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FeedHeader
        onNotificationsPress={() => router.push('/notifications')}
        onMessagesPress={() => router.push('/messages')}
      />

      <FlatList
        data={FEED_POSTS}
        keyExtractor={(item) => item.id}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.feedContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <StoriesStrip
            stories={STORIES}
            viewedIds={viewedStories}
            onAddStory={() => router.push('/new-reel')}
            onSelectStory={handleSelectStory}
          />
        }
        renderItem={({ item }) => {
          const isLiked = Boolean(likedIds[item.id]);
          const likeCount = item.likes + (isLiked ? 1 : 0);

          return (
            <FeedPostCard
              author={item.author}
              initials={item.initials}
              avatarColor={item.avatarColor}
              meta={item.meta}
              likes={likeCount}
              liked={isLiked}
              commentsCount={item.commentsCount}
              caption={item.caption}
              hashtag={item.hashtag}
              onToggleLike={() => handleToggleLike(item.id)}
              onComment={() => handleOpenComments(item)}
              onShare={() => handleShare(item)}
              onViewPost={() =>
                router.push({
                  pathname: '/post/[id]',
                  params: { id: item.id },
                })
              }
              onMorePress={() =>
                router.push({
                  pathname: '/post-options/[id]',
                  params: { id: item.id },
                })
              }
            >
              {item.mediaType === 'dashboard' ? (
                <DashboardShowcaseMedia />
              ) : (
                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: '/post/[id]',
                      params: { id: item.id },
                    })
                  }
                >
                  <CodeSnippetMedia
                    filename={item.filename ?? 'snippet.js'}
                    lines={item.codeLines ?? []}
                  />
                </Pressable>
              )}
            </FeedPostCard>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  feedContent: {
    width: '100%',
    maxWidth: 468,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingBottom: 32,
    gap: 14,
  },
});
