import { Feather, Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { CodeSnippetMedia } from '@/components/CodeSnippetMedia';
import { DashboardShowcaseMedia } from '@/components/DashboardShowcaseMedia';
import { PostActionRow } from '@/components/PostActionRow';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';
import { getPostById } from '@/data/posts';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const postId = Array.isArray(id) ? id[0] : id;
  const post = getPostById(postId);

  const [liked, setLiked] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/feed');
    }
  };

  const handleShare = () => {
    router.push({
      pathname: '/share/[id]',
      params: { id: post.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenTopBar title="Post" onBack={handleBack} />

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Author row */}
          <View style={styles.authorHeader}>
            <Pressable
              style={styles.authorLeft}
              onPress={() =>
                router.push({
                  pathname: '/user/[handle]',
                  params: { handle: post.author },
                })
              }
            >
              <Avatar
                initials={post.initials}
                backgroundColor={post.avatarColor}
                size={40}
              />
              <View style={styles.authorMeta}>
                <Text style={styles.authorName}>{post.author}</Text>
                <Text style={styles.metaText}>{post.meta}</Text>
              </View>
            </Pressable>

            <Pressable
              onPress={() =>
                router.push({
                  pathname: '/post-options/[id]',
                  params: { id: post.id },
                })
              }
              hitSlop={10}
            >
              <Feather
                name="more-horizontal"
                size={19}
                color={Colors.textMuted}
              />
            </Pressable>
          </View>

          {/* Post media */}
          {post.mediaType === 'dashboard' ? (
            <DashboardShowcaseMedia />
          ) : (
            <CodeSnippetMedia
              filename={post.filename ?? 'snippet.js'}
              lines={post.codeLines ?? []}
            />
          )}

          {/* Like, Comments & Share pills */}
          <PostActionRow
            likes={post.likes + (liked ? 1 : 0)}
            liked={liked}
            onToggleLike={() => setLiked((prev) => !prev)}
            onComment={() =>
              router.push({
                pathname: '/comments/[id]',
                params: { id: post.id },
              })
            }
            commentsCount={post.commentsCount}
            onShare={handleShare}
          />

          {/* Explain this code AI CTA for code posts */}
          {post.mediaType === 'code' ? (
            <Pressable
              style={({ pressed }) => [
                styles.explainButton,
                pressed && styles.explainButtonPressed,
              ]}
              onPress={() =>
                router.push({
                  pathname: '/explain-code/[id]',
                  params: { id: post.id },
                })
              }
            >
              <Ionicons
                name="sparkles-outline"
                size={17}
                color="#B4A6FF"
              />
              <Text style={styles.explainButtonText}>Explain this code</Text>
            </Pressable>
          ) : null}

          {/* Full post description */}
          <Text style={styles.description}>{post.fullDescription}</Text>

          {/* Hashtag chips */}
          <View style={styles.hashtagsRow}>
            {post.hashtags.map((tag) => (
              <View key={tag} style={styles.hashtagChip}>
                <Text style={styles.hashtagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Liked by card */}
          <View style={styles.likedByCard}>
            <Text style={styles.likedByTitle}>Liked by</Text>

            <View style={styles.likersList}>
              {post.likedBy.map((liker) => (
                <Pressable
                  key={liker.id}
                  style={styles.likerRow}
                  onPress={() =>
                    router.push({
                      pathname: '/user/[handle]',
                      params: { handle: liker.handle },
                    })
                  }
                >
                  <Avatar
                    initials={liker.initials}
                    backgroundColor={liker.avatarColor}
                    size={38}
                  />
                  <Text style={styles.likerHandle}>{liker.handle}</Text>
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
    paddingBottom: 40,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 16,
  },
  authorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  authorMeta: {
    gap: 2,
  },
  authorName: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  metaText: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  moreDots: {
    color: Colors.textMuted,
    fontSize: 13,
    letterSpacing: 1.5,
  },
  explainButton: {
    height: 48,
    borderRadius: 14,
    backgroundColor: '#131422',
    borderWidth: 1,
    borderColor: '#6D5CE8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  explainButtonPressed: {
    backgroundColor: '#1B1C30',
  },
  explainButtonText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  description: {
    color: '#E5E7EB',
    fontSize: 15,
    lineHeight: 22,
  },
  hashtagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  hashtagChip: {
    backgroundColor: '#171C28',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  hashtagText: {
    color: Colors.accent,
    fontSize: 13,
    fontWeight: '600',
  },
  likedByCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    padding: 16,
    gap: 14,
    marginTop: 2,
  },
  likedByTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  likersList: {
    gap: 12,
  },
  likerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  likerHandle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
});
