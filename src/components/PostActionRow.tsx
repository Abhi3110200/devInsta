import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';

import { CommentBubbleIcon, HeartIcon, ShareIcon } from '@/components/NavIcons';
import { Colors } from '@/constants/colors';

type PostActionRowProps = {
  likes: number;
  liked: boolean;
  onToggleLike: () => void;
  onShare: () => void;
  onComment?: () => void;
  commentsCount?: number;
};

export function PostActionRow({
  likes,
  liked,
  onToggleLike,
  onShare,
  onComment,
  commentsCount,
}: PostActionRowProps) {
  const heartScale = useSharedValue(1);

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handleLikePress = () => {
    heartScale.value = withSequence(
      withSpring(1.34, { damping: 10, stiffness: 420 }),
      withSpring(1, { damping: 12, stiffness: 300 })
    );
    onToggleLike();
  };

  return (
    <View style={styles.actionsRow}>
      <Pressable
        style={({ pressed }) => [
          styles.actionPill,
          liked && styles.actionPillActive,
          pressed && styles.actionPillPressed,
        ]}
        onPress={handleLikePress}
      >
        <Animated.View style={heartAnimatedStyle}>
          <HeartIcon
            color={liked ? Colors.accent : Colors.textPrimary}
            filled={liked}
          />
        </Animated.View>
        <Text style={[styles.actionText, liked && styles.actionTextActive]}>
          {likes}
        </Text>
      </Pressable>

      {onComment ? (
        <Pressable
          style={({ pressed }) => [
            styles.actionPill,
            pressed && styles.actionPillPressed,
          ]}
          onPress={onComment}
        >
          <CommentBubbleIcon color={Colors.textPrimary} />
          <Text style={styles.actionText}>{commentsCount ?? 3}</Text>
        </Pressable>
      ) : null}

      <Pressable
        style={({ pressed }) => [
          styles.actionPill,
          pressed && styles.actionPillPressed,
        ]}
        onPress={onShare}
      >
        <ShareIcon color={Colors.textPrimary} />
        <Text style={styles.actionText}>Share</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  actionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#1B1F2C',
    borderWidth: 1,
    borderColor: '#272D3E',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  actionPillActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.statusSurface,
  },
  actionPillPressed: {
    opacity: 0.82,
  },
  actionText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  actionTextActive: {
    color: Colors.accent,
  },
});
