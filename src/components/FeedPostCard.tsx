import { Feather } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { PostActionRow } from '@/components/PostActionRow';
import { Colors } from '@/constants/colors';

type FeedPostCardProps = {
  author: string;
  initials: string;
  avatarColor: string;
  meta: string;
  likes: number;
  liked: boolean;
  commentsCount?: number;
  caption: string;
  hashtag: string;
  onToggleLike: () => void;
  onComment?: () => void;
  onShare: () => void;
  onViewPost: () => void;
  onMorePress?: () => void;
  children: ReactNode;
};

export function FeedPostCard({
  author,
  initials,
  avatarColor,
  meta,
  likes,
  liked,
  commentsCount,
  caption,
  hashtag,
  onToggleLike,
  onComment,
  onShare,
  onViewPost,
  onMorePress,
  children,
}: FeedPostCardProps) {
  return (
    <View style={styles.card}>
      {/* Author header */}
      <View style={styles.header}>
        <Pressable
          style={({ pressed }) => [
            styles.authorRow,
            pressed && styles.pressed,
          ]}
          onPress={onViewPost}
        >
          <Avatar initials={initials} backgroundColor={avatarColor} size={38} />
          <View style={styles.authorMeta}>
            <Text style={styles.authorName}>{author}</Text>
            <Text style={styles.metaText}>{meta}</Text>
          </View>
        </Pressable>

        <Pressable onPress={onMorePress} hitSlop={10}>
          <Feather name="more-horizontal" size={19} color={Colors.textMuted} />
        </Pressable>
      </View>

      {/* Media content */}
      <View>{children}</View>

      {/* Action pills */}
      <PostActionRow
        likes={likes}
        liked={liked}
        commentsCount={commentsCount}
        onToggleLike={onToggleLike}
        onComment={onComment}
        onShare={onShare}
      />

      {/* Caption + View post */}
      <Pressable
        onPress={onViewPost}
        hitSlop={8}
        style={({ pressed }) => pressed && styles.pressed}
      >
        <Text style={styles.caption}>
          {caption}{' '}
          <Text style={styles.hashtag}>{hashtag}</Text>{' '}
          <Text style={styles.viewPost}>View post</Text>
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 22,
    padding: 14,
    gap: 13,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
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
  pressed: {
    opacity: 0.78,
  },
  caption: {
    color: '#E5E7EB',
    fontSize: 14,
    lineHeight: 20,
  },
  hashtag: {
    color: Colors.accent,
    fontWeight: '600',
  },
  viewPost: {
    color: Colors.textMuted,
    textDecorationLine: 'underline',
  },
});
