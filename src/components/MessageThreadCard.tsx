import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Colors } from '@/constants/colors';

type MessageThreadCardProps = {
  initials: string;
  avatarColor: string;
  handle: string;
  preview: string;
  timeAgo: string;
  unreadCount?: number;
  onPress: () => void;
};

export function MessageThreadCard({
  initials,
  avatarColor,
  handle,
  preview,
  timeAgo,
  unreadCount = 0,
  onPress,
}: MessageThreadCardProps) {
  const hasUnread = unreadCount > 0;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Avatar initials={initials} backgroundColor={avatarColor} size={44} />

      <View style={styles.content}>
        <Text style={styles.handle} numberOfLines={1}>
          {handle}
        </Text>
        <Text
          style={[styles.preview, hasUnread && styles.previewUnread]}
          numberOfLines={1}
        >
          {preview}
        </Text>
      </View>

      <View style={styles.rightCol}>
        <Text style={styles.time}>{timeAgo}</Text>
        {hasUnread ? (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>{unreadCount}</Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  pressed: {
    backgroundColor: Colors.surfacePressed,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  handle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  preview: {
    color: Colors.textMuted,
    fontSize: 13,
  },
  previewUnread: {
    color: '#E5E7EB',
    fontWeight: '500',
  },
  rightCol: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 6,
  },
  time: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: Colors.accentText,
    fontSize: 11,
    fontWeight: '800',
  },
});
