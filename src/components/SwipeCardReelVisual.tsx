import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Colors } from '@/constants/colors';

type SwipeCardReelVisualProps = {
  accentColor?: string;
  secondaryCardColor?: string;
};

export function SwipeCardReelVisual({
  accentColor = Colors.accent,
  secondaryCardColor = '#8E7BFF',
}: SwipeCardReelVisualProps) {
  const cardShiftX = useSharedValue(0);
  const cardRotate = useSharedValue(8);
  const arrowNudge = useSharedValue(0);

  useEffect(() => {
    arrowNudge.value = withRepeat(
      withTiming(8, { duration: 1100, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, [arrowNudge]);

  const handleCardTap = () => {
    cardShiftX.value = withSequence(
      withTiming(46, { duration: 180, easing: Easing.out(Easing.cubic) }),
      withSpring(0, { damping: 13, stiffness: 190 })
    );
    cardRotate.value = withSequence(
      withTiming(16, { duration: 180 }),
      withSpring(8, { damping: 13, stiffness: 190 })
    );
  };

  const frontCardAnimated = useAnimatedStyle(() => ({
    transform: [
      { translateX: 6 + cardShiftX.value },
      { translateY: -4 },
      { rotate: `${cardRotate.value}deg` },
    ],
  }));

  const arrowAnimated = useAnimatedStyle(() => ({
    transform: [{ translateX: arrowNudge.value }],
  }));

  return (
    <View style={styles.stage} accessible={false}>
      <Pressable style={styles.cardStack} onPress={handleCardTap}>
        {/* Back tilted card */}
        <View style={styles.backCard} />

        {/* Middle periwinkle tilted card */}
        <View
          style={[styles.middleCard, { backgroundColor: secondaryCardColor }]}
        />

        {/* Front white swipe card */}
        <Animated.View style={[styles.frontCard, frontCardAnimated]}>
          <View style={[styles.checkPanel, { backgroundColor: accentColor }]}>
            <View style={styles.checkCircle}>
              <View style={[styles.checkMark, { borderColor: accentColor }]} />
            </View>
          </View>

          <View style={styles.cardBody}>
            <View style={styles.linePrimary} />
            <View style={styles.lineSecondary} />
            <View style={styles.lineTertiary} />
            <View
              style={[styles.cardPill, { backgroundColor: secondaryCardColor }]}
            />
          </View>
        </Animated.View>
      </Pressable>

      {/* Curved swipe arrow underneath */}
      <Animated.View style={[styles.arrowContainer, arrowAnimated]}>
        <View style={styles.arrowClip}>
          <View style={[styles.arrowArc, { borderColor: accentColor }]} />
        </View>
        <View style={[styles.arrowHead, { borderColor: accentColor }]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
  },
  cardStack: {
    width: 230,
    height: 274,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  backCard: {
    position: 'absolute',
    width: 176,
    height: 236,
    borderRadius: 24,
    backgroundColor: '#372B6C',
    transform: [{ translateX: -18 }, { translateY: 6 }, { rotate: '-13deg' }],
  },
  middleCard: {
    position: 'absolute',
    width: 178,
    height: 238,
    borderRadius: 24,
    transform: [{ translateX: -6 }, { translateY: 4 }, { rotate: '-6deg' }],
  },
  frontCard: {
    width: 184,
    height: 244,
    borderRadius: 24,
    backgroundColor: '#F3F5FA',
    padding: 13,
    gap: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },
  checkPanel: {
    height: 118,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#161229',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    width: 20,
    height: 11,
    borderLeftWidth: 3.5,
    borderBottomWidth: 3.5,
    transform: [{ rotate: '-45deg' }, { translateY: -2 }],
    borderRadius: 1,
  },
  cardBody: {
    gap: 8,
    paddingHorizontal: 2,
  },
  linePrimary: {
    height: 9,
    width: '66%',
    borderRadius: 5,
    backgroundColor: '#171429',
  },
  lineSecondary: {
    height: 6,
    width: '92%',
    borderRadius: 3,
    backgroundColor: '#A7ADBC',
  },
  lineTertiary: {
    height: 6,
    width: '78%',
    borderRadius: 3,
    backgroundColor: '#B8BDCB',
  },
  cardPill: {
    height: 20,
    width: 56,
    borderRadius: 10,
    marginTop: 4,
  },

  // Curved lime swipe arrow
  arrowContainer: {
    width: 176,
    height: 46,
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
  },
  arrowClip: {
    width: 168,
    height: 44,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  arrowArc: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 3.5,
    borderTopColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  arrowHead: {
    position: 'absolute',
    right: 6,
    bottom: 18,
    width: 14,
    height: 14,
    borderTopWidth: 3.5,
    borderRightWidth: 3.5,
    borderRadius: 1.5,
    transform: [{ rotate: '12deg' }],
  },
});
