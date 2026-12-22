import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Colors } from '@/constants/colors';

export type NotificationThumbType = 'dashboard' | 'mobile' | 'code';

type NotificationRowProps = {
  initials: string;
  avatarColor: string;
  handle: string;
  actionText: string;
  timeAgo: string;
  highlighted?: boolean;
  thumbType?: NotificationThumbType;
  showFollowBack?: boolean;
  isFollowing?: boolean;
  onPress: () => void;
  onFollowToggle?: () => void;
};

function MiniThumb({ type }: { type: NotificationThumbType }) {
  if (type === 'dashboard') {
    return (
      <View style={[styles.thumb, styles.thumbDashboard]}>
        <View style={styles.miniMetricRow}>
          <View style={[styles.miniPill, { backgroundColor: Colors.accent }]} />
          <View style={[styles.miniPill, { backgroundColor: '#5EEAD4' }]} />
          <View style={[styles.miniPill, { backgroundColor: '#9580FF' }]} />
        </View>
        <View style={styles.miniBottom}>
          <View style={styles.miniBars}>
            {[6, 10, 8, 13, 15].map((h, i) => (
              <View
                key={i}
                style={[
                  styles.miniBar,
                  {
                    height: h,
                    backgroundColor: i === 4 ? Colors.accent : '#8B7CF6',
                  },
                ]}
              />
            ))}
          </View>
          <View style={styles.miniDonut} />
        </View>
      </View>
    );
  }

  if (type === 'mobile') {
    return (
      <View style={[styles.thumb, styles.thumbMobile]}>
        <View style={styles.miniPhone}>
          <View style={styles.miniPhoneHero} />
          <View style={styles.miniPhoneDotRow}>
            <View style={[styles.miniDot, { backgroundColor: Colors.accent }]} />
            <View style={styles.miniLine} />
          </View>
          <View style={styles.miniPhoneDotRow}>
            <View style={[styles.miniDot, { backgroundColor: '#5EEAD4' }]} />
            <View style={styles.miniLine} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.thumb, styles.thumbCode]}>
      {[
        { w: '65%' as const, c: Colors.accent },
        { w: '85%' as const, c: '#8A93A6' },
        { w: '50%' as const, c: '#5EEAD4' },
        { w: '72%' as const, c: '#F86E87' },
      ].map((line, i) => (
        <View
          key={i}
          style={[styles.miniCodeBar, { width: line.w, backgroundColor: line.c }]}
        />
      ))}
    </View>
  );
}

export function NotificationRow({
  initials,
  avatarColor,
  handle,
  actionText,
  timeAgo,
  highlighted = false,
  thumbType,
  showFollowBack = false,
  isFollowing = false,
  onPress,
  onFollowToggle,
}: NotificationRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        highlighted && styles.rowCard,
        pressed && styles.pressed,
      ]}
    >
      <Avatar initials={initials} backgroundColor={avatarColor} size={42} />

      <View style={styles.textBlock}>
        <Text style={styles.message} numberOfLines={2}>
          <Text style={styles.handle}>{handle}</Text> {actionText}
        </Text>
        <Text style={styles.time}>{timeAgo}</Text>
      </View>

      {showFollowBack ? (
        <Pressable
          style={({ pressed }) => [
            styles.followButton,
            isFollowing && styles.followingButton,
            pressed && styles.pressed,
          ]}
          onPress={(e) => {
            e.stopPropagation();
            onFollowToggle?.();
          }}
        >
          <Text
            style={[
              styles.followText,
              isFollowing && styles.followingText,
            ]}
          >
            {isFollowing ? 'Following' : 'Follow back'}
          </Text>
        </Pressable>
      ) : thumbType ? (
        <MiniThumb type={thumbType} />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  rowCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
  pressed: {
    opacity: 0.82,
  },
  textBlock: {
    flex: 1,
    gap: 4,
  },
  message: {
    color: '#E5E7EB',
    fontSize: 14,
    lineHeight: 19,
  },
  handle: {
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  time: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  followButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  followingButton: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  followText: {
    color: Colors.accentText,
    fontSize: 12,
    fontWeight: '700',
  },
  followingText: {
    color: Colors.textPrimary,
  },

  // Mini thumbnails (44x44)
  thumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
    overflow: 'hidden',
    padding: 5,
    justifyContent: 'center',
  },
  thumbDashboard: {
    backgroundColor: '#191438',
    gap: 4,
  },
  miniMetricRow: {
    flexDirection: 'row',
    gap: 2.5,
  },
  miniPill: {
    flex: 1,
    height: 3.5,
    borderRadius: 2,
  },
  miniBottom: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  miniBars: {
    flex: 1.4,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 1.5,
  },
  miniBar: {
    flex: 1,
    borderRadius: 1,
  },
  miniDonut: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.accent,
    borderLeftColor: '#262C40',
  },
  thumbMobile: {
    backgroundColor: '#102824',
    alignItems: 'center',
  },
  miniPhone: {
    width: 24,
    height: 34,
    borderRadius: 5,
    backgroundColor: '#10131C',
    padding: 3,
    gap: 3,
  },
  miniPhoneHero: {
    height: 9,
    borderRadius: 2.5,
    backgroundColor: '#8F7BFF',
  },
  miniPhoneDotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  miniDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  miniLine: {
    flex: 1,
    height: 2.5,
    borderRadius: 1,
    backgroundColor: '#3B425B',
  },
  thumbCode: {
    backgroundColor: '#131722',
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 4,
    paddingHorizontal: 6,
  },
  miniCodeBar: {
    height: 3,
    borderRadius: 1.5,
  },
});
