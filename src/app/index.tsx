import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { type ComponentRef, useRef, useState } from 'react';
import {
  FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { LoginHeroIllustration } from '@/components/LoginHeroIllustration';
import { SwipeCardReelVisual } from '@/components/SwipeCardReelVisual';
import { Colors } from '@/constants/colors';

type OnboardingSlide = {
  id: 'ship' | 'reels' | 'grow';
  tag: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
};

const SLIDES: OnboardingSlide[] = [
  {
    id: 'ship',
    tag: '01 · SHIP',
    titlePrefix: 'Show what\nyou ',
    titleAccent: 'build.',
    subtitle:
      'Share UI shots, live demos, and syntax-highlighted code snippets with fellow developers.',
  },
  {
    id: 'reels',
    tag: '02 · REELS',
    titlePrefix: 'Record dev\n',
    titleAccent: 'reels fast.',
    subtitle:
      'Film 60-second walkthroughs with an AI teleprompter, join weekly challenges, and climb the leaderboard.',
  },
  {
    id: 'grow',
    tag: '03 · GROW',
    titlePrefix: 'Turn commits\ninto ',
    titleAccent: 'impact.',
    subtitle:
      'Explain any snippet with AI, earn streak badges, and export your developer portfolio in one tap.',
  },
];

function GrowVisualCard() {
  return (
    <View style={styles.growStage}>
      {/* AI Explain floating card */}
      <View style={styles.aiCard}>
        <View style={styles.aiCardHeader}>
          <View style={styles.aiBadge}>
            <Ionicons name="sparkles" size={14} color={Colors.accentText} />
          </View>
          <Text style={styles.aiCardTitle}>AI Code Copilot</Text>
        </View>
        <Text style={styles.aiCardBody}>
          Explains snippets, writes captions &amp; generates 45s reel hooks.
        </Text>
      </View>

      {/* Streak + Portfolio row */}
      <View style={styles.growBottomRow}>
        <View style={styles.streakMiniCard}>
          <Ionicons name="flame-outline" size={22} color="#FBC057" />
          <Text style={styles.streakMiniValue}>12 days</Text>
          <Text style={styles.streakMiniLabel}>Streak</Text>
        </View>

        <View style={styles.portfolioMiniCard}>
          <View style={styles.portfolioMiniRow}>
            <View style={styles.portfolioDot} />
            <Text style={styles.portfolioMiniTitle}>Portfolio</Text>
          </View>
          <View style={styles.portfolioMiniPills}>
            <View style={styles.miniTag}>
              <Text style={styles.miniTagText}>PulseBoard</Text>
            </View>
            <View style={styles.miniTag}>
              <Text style={styles.miniTagText}>GraphNote</Text>
            </View>
          </View>
          <View style={styles.exportRow}>
            <Feather name="check-circle" size={12} color="#15803D" />
            <Text style={styles.exportText}>PDF &amp; link ready</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const listRef = useRef<ComponentRef<typeof FlatList<OnboardingSlide>>>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const isLastSlide = activeIndex === SLIDES.length - 1;

  const handleMomentumScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(Math.max(0, Math.min(SLIDES.length - 1, nextIndex)));
  };

  const handleNext = () => {
    if (isLastSlide) {
      router.replace('/login');
      return;
    }
    const next = activeIndex + 1;
    listRef.current?.scrollToIndex({ index: next, animated: true });
    setActiveIndex(next);
  };

  const handleSkip = () => {
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      {/* Top brand + Skip bar */}
      <View style={styles.topBar}>
        <Text style={styles.brand}>
          devInsta<Text style={styles.brandDot}>.</Text>
        </Text>

        {!isLastSlide ? (
          <Pressable
            onPress={handleSkip}
            hitSlop={10}
            style={({ pressed }) => pressed && styles.pressed}
          >
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        ) : (
          <View />
        )}
      </View>

      {/* 3-slide horizontal pager */}
      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={styles.slideInner}>
              <View style={styles.visualArea}>
                {item.id === 'ship' ? (
                  <LoginHeroIllustration />
                ) : item.id === 'reels' ? (
                  <View style={styles.reelVisualScale}>
                    <SwipeCardReelVisual />
                  </View>
                ) : (
                  <GrowVisualCard />
                )}
              </View>

              <Animated.View
                entering={FadeInDown.duration(360)}
                style={styles.copyBlock}
              >
                <View style={styles.tagPill}>
                  <Text style={styles.tagText}>{item.tag}</Text>
                </View>

                <Text style={styles.headline}>
                  {item.titlePrefix}
                  <Text style={styles.headlineAccent}>{item.titleAccent}</Text>
                </Text>

                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </Animated.View>
            </View>
          </View>
        )}
      />

      {/* Bottom pagination dots + Next / Get started CTA */}
      <View style={styles.footer}>
        <View style={styles.footerInner}>
          <View style={styles.dotsRow}>
            {SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Pressable
                  key={slide.id}
                  onPress={() => {
                    listRef.current?.scrollToIndex({
                      index: idx,
                      animated: true,
                    });
                    setActiveIndex(idx);
                  }}
                  hitSlop={8}
                  style={[styles.dot, isActive && styles.dotActive]}
                />
              );
            })}
          </View>

          <AppButton
            label={isLastSlide ? 'Get started' : 'Next'}
            onPress={handleNext}
          />

          <View style={styles.signInRow}>
            <Text style={styles.signInPrompt}>Already have an account?</Text>
            <Pressable onPress={handleSkip} hitSlop={8}>
              <Text style={styles.signInLink}>Sign in</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  topBar: {
    width: '100%',
    maxWidth: 468,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 6,
  },
  brand: {
    color: Colors.textPrimary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  brandDot: {
    color: Colors.accent,
  },
  skipText: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  slideInner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  visualArea: {
    height: 290,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reelVisualScale: {
    transform: [{ scale: 0.84 }],
  },
  copyBlock: {
    gap: 12,
  },
  tagPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagText: {
    color: Colors.accent,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  headline: {
    color: Colors.textPrimary,
    fontSize: 38,
    fontWeight: '800',
    lineHeight: 43,
    letterSpacing: -0.9,
  },
  headlineAccent: {
    color: Colors.accent,
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },

  // Slide 3 Grow visual
  growStage: {
    width: '100%',
    gap: 12,
  },
  aiCard: {
    backgroundColor: '#191734',
    borderWidth: 1,
    borderColor: '#4E41A8',
    borderRadius: 20,
    padding: 16,
    gap: 10,
  },
  aiCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  aiBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#8F7BFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiCardTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '800',
  },
  aiCardBody: {
    color: '#D1D5DB',
    fontSize: 13.5,
    lineHeight: 19,
  },
  growBottomRow: {
    flexDirection: 'row',
    gap: 12,
  },
  streakMiniCard: {
    width: 110,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  streakMiniValue: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },
  streakMiniLabel: {
    color: Colors.textMuted,
    fontSize: 11.5,
  },
  portfolioMiniCard: {
    flex: 1,
    backgroundColor: '#F3F5FA',
    borderRadius: 20,
    padding: 14,
    gap: 8,
  },
  portfolioMiniRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  portfolioDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.accent,
  },
  portfolioMiniTitle: {
    color: '#0D0F14',
    fontSize: 14,
    fontWeight: '800',
  },
  portfolioMiniPills: {
    flexDirection: 'row',
    gap: 6,
  },
  miniTag: {
    backgroundColor: '#E2E7F2',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  miniTagText: {
    color: '#1F2433',
    fontSize: 11,
    fontWeight: '600',
  },
  exportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  exportText: {
    color: '#15803D',
    fontSize: 11.5,
    fontWeight: '700',
  },

  // Footer
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 18,
  },
  footerInner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    gap: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2B3144',
  },
  dotActive: {
    width: 26,
    backgroundColor: Colors.accent,
  },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  signInPrompt: {
    color: Colors.textMuted,
    fontSize: 13.5,
  },
  signInLink: {
    color: Colors.accent,
    fontSize: 13.5,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.75,
  },
});
