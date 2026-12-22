import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';

const SLIDES = [
  {
    bars: [28, 46, 36, 58, 48, 66],
    highlightIndex: 5,
    donutRotation: '25deg',
  },
  {
    bars: [42, 30, 56, 44, 62, 52],
    highlightIndex: 4,
    donutRotation: '115deg',
  },
  {
    bars: [24, 52, 64, 38, 46, 58],
    highlightIndex: 2,
    donutRotation: '205deg',
  },
];

type DashboardShowcaseMediaProps = {
  showCarouselControls?: boolean;
};

export function DashboardShowcaseMedia({
  showCarouselControls = true,
}: DashboardShowcaseMediaProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = SLIDES[activeSlide];

  const handleNextSlide = () => {
    if (!showCarouselControls) return;
    setActiveSlide((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <Pressable style={styles.backdrop} onPress={handleNextSlide}>
      {/* Subtle decorative corner glow */}
      <View style={styles.cornerGlow} />

      {/* Top-right slide counter */}
      {showCarouselControls ? (
        <View style={styles.counterBadge}>
          <Text style={styles.counterText}>
            {activeSlide + 1} / {SLIDES.length}
          </Text>
        </View>
      ) : null}

      {/* Dashboard window */}
      <View style={styles.window}>
        <View style={styles.windowDots}>
          <View style={[styles.dot, styles.dotRed]} />
          <View style={[styles.dot, styles.dotYellow]} />
          <View style={[styles.dot, styles.dotGreen]} />
        </View>

        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <View style={[styles.metricMuted, { width: '56%' }]} />
            <View style={[styles.metricBar, styles.accentLime]} />
          </View>
          <View style={styles.metricCard}>
            <View style={[styles.metricMuted, { width: '62%' }]} />
            <View style={[styles.metricBar, styles.accentMint]} />
          </View>
          <View style={styles.metricCard}>
            <View style={[styles.metricMuted, { width: '52%' }]} />
            <View style={[styles.metricBar, styles.accentPurple]} />
          </View>
        </View>

        <View style={styles.chartsRow}>
          <View style={styles.barChartPanel}>
            {current.bars.map((height, index) => (
              <View
                key={index}
                style={[
                  styles.bar,
                  {
                    height,
                    backgroundColor:
                      index === current.highlightIndex
                        ? Colors.accent
                        : '#8B7CF6',
                  },
                ]}
              />
            ))}
          </View>

          <View style={styles.donutPanel}>
            <View style={styles.donutTrack}>
              <View
                style={[
                  styles.donutArc,
                  { transform: [{ rotate: current.donutRotation }] },
                ]}
              />
            </View>
            <View style={styles.donutFooterLine} />
          </View>
        </View>
      </View>

      {/* Pagination dots */}
      {showCarouselControls ? (
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => {
            const isActive = index === activeSlide;
            return (
              <Pressable
                key={index}
                onPress={() => setActiveSlide(index)}
                hitSlop={6}
                style={[
                  styles.paginationDot,
                  isActive && styles.paginationDotActive,
                ]}
              />
            );
          })}
        </View>
      ) : (
        <View style={styles.noPaginationSpacer} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: '#191438',
    borderRadius: 18,
    paddingTop: 18,
    paddingHorizontal: 18,
    paddingBottom: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  cornerGlow: {
    position: 'absolute',
    top: -28,
    right: -24,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#2A235C',
    opacity: 0.7,
  },
  counterBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 2,
    backgroundColor: 'rgba(11, 13, 20, 0.8)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  counterText: {
    color: Colors.textPrimary,
    fontSize: 11,
    fontWeight: '700',
  },
  window: {
    backgroundColor: '#10131F',
    borderRadius: 16,
    padding: 14,
    gap: 12,
  },
  windowDots: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  dotRed: {
    backgroundColor: '#F87171',
  },
  dotYellow: {
    backgroundColor: '#FACC15',
  },
  dotGreen: {
    backgroundColor: Colors.accent,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  metricCard: {
    flex: 1,
    backgroundColor: '#181C2A',
    borderRadius: 10,
    padding: 9,
    gap: 8,
  },
  metricMuted: {
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3B425B',
  },
  metricBar: {
    height: 8,
    width: '82%',
    borderRadius: 4,
  },
  accentLime: {
    backgroundColor: Colors.accent,
  },
  accentMint: {
    backgroundColor: '#5EEAD4',
  },
  accentPurple: {
    backgroundColor: '#9580FF',
  },
  chartsRow: {
    flexDirection: 'row',
    gap: 10,
    height: 98,
  },
  barChartPanel: {
    flex: 1.65,
    backgroundColor: '#161A28',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingBottom: 10,
    paddingTop: 14,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 7,
  },
  bar: {
    flex: 1,
    borderRadius: 4,
  },
  donutPanel: {
    flex: 1,
    backgroundColor: '#161A28',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 10,
  },
  donutTrack: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 6,
    borderColor: '#262C40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutArc: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 6,
    borderTopColor: Colors.accent,
    borderRightColor: Colors.accent,
    borderBottomColor: Colors.accent,
    borderLeftColor: 'transparent',
  },
  donutFooterLine: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3B425B',
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 10,
  },
  paginationDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#6B7280',
  },
  paginationDotActive: {
    width: 18,
    backgroundColor: Colors.textPrimary,
  },
  noPaginationSpacer: {
    height: 6,
  },
});
