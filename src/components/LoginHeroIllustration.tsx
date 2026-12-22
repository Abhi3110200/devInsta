import { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const BAR_HEIGHTS = [16, 30, 42, 26, 48, 56, 36];

export function LoginHeroIllustration() {
  const floatY = useSharedValue(0);

  useEffect(() => {
    floatY.value = withRepeat(
      withTiming(-6, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
      -1,
      true
    );
  }, [floatY]);

  const dashboardFloat = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }, { rotate: '-6deg' }],
  }));

  const phoneFloat = useAnimatedStyle(() => ({
    transform: [{ translateY: -floatY.value * 0.8 }, { rotate: '7deg' }],
  }));

  const pillFloat = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value * 0.45 }, { rotate: '-3deg' }],
  }));

  return (
    <View style={styles.wrapper} accessible={false}>
      <View style={styles.cardsStage}>
        {/* Left tilted analytics dashboard window */}
        <Animated.View
          entering={FadeInDown.duration(500).delay(60)}
          style={[styles.dashboardFrame, dashboardFloat]}
        >
          <View style={styles.dashboardInner}>
            {/* Window traffic lights */}
            <View style={styles.windowDots}>
              <View style={[styles.dot, styles.dotRed]} />
              <View style={[styles.dot, styles.dotYellow]} />
              <View style={[styles.dot, styles.dotGreen]} />
            </View>

            {/* Three small metric cards */}
            <View style={styles.metricsRow}>
              <View style={styles.metricCard}>
                <View style={[styles.metricLineMuted, { width: '55%' }]} />
                <View style={[styles.metricAccent, styles.accentLime]} />
              </View>
              <View style={styles.metricCard}>
                <View style={[styles.metricLineMuted, { width: '65%' }]} />
                <View style={[styles.metricAccent, styles.accentMint]} />
              </View>
              <View style={styles.metricCard}>
                <View style={[styles.metricLineMuted, { width: '50%' }]} />
                <View style={[styles.metricAccent, styles.accentPurple]} />
              </View>
            </View>

            {/* Charts row: bar chart + donut ring */}
            <View style={styles.chartsRow}>
              <View style={styles.barChartBox}>
                {BAR_HEIGHTS.map((height, index) => (
                  <View
                    key={index}
                    style={[
                      styles.bar,
                      {
                        height,
                        opacity: index % 2 === 0 ? 0.85 : 1,
                      },
                    ]}
                  />
                ))}
              </View>

              <View style={styles.donutBox}>
                <View style={styles.donutTrack}>
                  <View style={styles.donutArc} />
                </View>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Right tilted mobile preview card */}
        <Animated.View
          entering={FadeInDown.duration(520).delay(140)}
          style={[styles.phoneFrame, phoneFloat]}
        >
          <View style={styles.phoneScreen}>
            <View style={styles.phoneNotch} />

            {/* Highlighted hero card inside phone */}
            <View style={styles.phoneHeroCard}>
              <View style={[styles.phoneHeroLine, { width: '72%' }]} />
              <View
                style={[
                  styles.phoneHeroLine,
                  { width: '48%', opacity: 0.7 },
                ]}
              />
            </View>

            {/* Feed / activity rows */}
            <View style={styles.phoneList}>
              <View style={styles.phoneListItem}>
                <View style={[styles.phoneItemDot, styles.accentLime]} />
                <View style={styles.phoneItemLines}>
                  <View style={[styles.phoneLinePrimary, { width: '78%' }]} />
                  <View style={[styles.phoneLineSecondary, { width: '52%' }]} />
                </View>
              </View>

              <View style={styles.phoneListItem}>
                <View style={[styles.phoneItemDot, styles.accentMint]} />
                <View style={styles.phoneItemLines}>
                  <View style={[styles.phoneLinePrimary, { width: '84%' }]} />
                  <View style={[styles.phoneLineSecondary, { width: '44%' }]} />
                </View>
              </View>

              <View style={styles.phoneListItem}>
                <View style={[styles.phoneItemDot, styles.accentCoral]} />
                <View style={styles.phoneItemLines}>
                  <View style={[styles.phoneLinePrimary, { width: '68%' }]} />
                  <View style={[styles.phoneLineSecondary, { width: '56%' }]} />
                </View>
              </View>
            </View>
          </View>
        </Animated.View>
      </View>

      {/* Overlapping git command pill */}
      <Animated.View
        entering={FadeInUp.springify().delay(240)}
        style={[styles.gitPill, pillFloat]}
      >
        <Text style={styles.gitPillText}>git push origin main</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 232,
    marginTop: 4,
    marginBottom: 16,
  },
  cardsStage: {
    width: 320,
    height: 205,
    position: 'relative',
  },

  // Left dashboard mockup
  dashboardFrame: {
    position: 'absolute',
    left: 2,
    top: 16,
    width: 196,
    height: 164,
    borderRadius: 18,
    backgroundColor: '#231D54',
    padding: 8,
    transform: [{ rotate: '-6deg' }],
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 8,
  },
  dashboardInner: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#111420',
    padding: 10,
    gap: 8,
  },
  windowDots: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  dotRed: {
    backgroundColor: '#F87171',
  },
  dotYellow: {
    backgroundColor: '#FACC15',
  },
  dotGreen: {
    backgroundColor: '#C4F567',
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#191D2C',
    borderRadius: 6,
    padding: 6,
    gap: 5,
  },
  metricLineMuted: {
    height: 3,
    borderRadius: 2,
    backgroundColor: '#3A415A',
  },
  metricAccent: {
    height: 5,
    width: '78%',
    borderRadius: 3,
  },
  accentLime: {
    backgroundColor: '#C4F567',
  },
  accentMint: {
    backgroundColor: '#5EEAD4',
  },
  accentPurple: {
    backgroundColor: '#9580FF',
  },
  accentCoral: {
    backgroundColor: '#F46D7A',
  },
  chartsRow: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
  },
  barChartBox: {
    flex: 1.55,
    backgroundColor: '#161A28',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingBottom: 7,
    paddingTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 4,
  },
  bar: {
    flex: 1,
    borderRadius: 3,
    backgroundColor: '#8B7CF6',
  },
  donutBox: {
    flex: 1,
    backgroundColor: '#161A28',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutTrack: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 5,
    borderColor: '#252B3F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutArc: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 5,
    borderTopColor: '#C4F567',
    borderRightColor: '#C4F567',
    borderBottomColor: '#C4F567',
    borderLeftColor: 'transparent',
    transform: [{ rotate: '25deg' }],
  },

  // Right phone mockup
  phoneFrame: {
    position: 'absolute',
    right: 6,
    top: 8,
    width: 132,
    height: 186,
    borderRadius: 22,
    backgroundColor: '#13312B',
    padding: 8,
    transform: [{ rotate: '7deg' }],
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 18,
    elevation: 10,
  },
  phoneScreen: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: '#10131C',
    padding: 9,
    gap: 8,
  },
  phoneNotch: {
    alignSelf: 'center',
    width: 32,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#222838',
    marginBottom: 2,
  },
  phoneHeroCard: {
    backgroundColor: '#8F7BFF',
    borderRadius: 10,
    padding: 9,
    gap: 6,
  },
  phoneHeroLine: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
  },
  phoneList: {
    flex: 1,
    gap: 6,
  },
  phoneListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171B27',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingVertical: 6,
    gap: 7,
  },
  phoneItemDot: {
    width: 9,
    height: 9,
    borderRadius: 4.5,
  },
  phoneItemLines: {
    flex: 1,
    gap: 4,
  },
  phoneLinePrimary: {
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#8A93A6',
  },
  phoneLineSecondary: {
    height: 2.5,
    borderRadius: 1.5,
    backgroundColor: '#3C445B',
  },

  // Overlapping git pill
  gitPill: {
    position: 'absolute',
    bottom: 8,
    backgroundColor: '#C4F567',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 14,
    transform: [{ rotate: '-3deg' }],
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 12,
  },
  gitPillText: {
    color: '#0D1017',
    fontSize: 13,
    fontWeight: '600',
    fontFamily: Platform.select({
      ios: 'Menlo',
      android: 'monospace',
      default: 'monospace',
    }),
    letterSpacing: 0.2,
  },
});
