import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BellIcon, CommentBubbleIcon } from '@/components/NavIcons';
import { Colors } from '@/constants/colors';

type FeedHeaderProps = {
  onNotificationsPress: () => void;
  onMessagesPress: () => void;
};

export function FeedHeader({
  onNotificationsPress,
  onMessagesPress,
}: FeedHeaderProps) {
  return (
    <View style={styles.topHeader}>
      <Text style={styles.brand}>
        devInsta<Text style={styles.brandDot}>.</Text>
      </Text>

      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.iconButtonPressed,
          ]}
          onPress={onNotificationsPress}
          hitSlop={6}
        >
          <BellIcon color={Colors.textPrimary} />
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.iconButtonPressed,
          ]}
          onPress={onMessagesPress}
          hitSlop={6}
        >
          <CommentBubbleIcon color={Colors.textPrimary} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topHeader: {
    width: '100%',
    maxWidth: 468,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 12,
  },
  brand: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  brandDot: {
    color: Colors.accent,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButtonPressed: {
    backgroundColor: Colors.surfacePressed,
  },
});
