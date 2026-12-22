import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  Easing,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { HeartIcon } from '@/components/NavIcons';
import { ReelDeskIllustration } from '@/components/ReelDeskIllustration';
import { Colors } from '@/constants/colors';

type StorySlide = {
  id: string;
  timeAgo: string;
  stickerText: string;
  glowColor: string;
};

type StoryAuthorData = {
  handle: string;
  initials: string;
  avatarColor: string;
  slides: StorySlide[];
};

const STORY_DATA: Record<string, StoryAuthorData> = {
  'rohan.dev': {
    handle: 'rohan.dev',
    initials: 'RK',
    avatarColor: '#5EEAD4',
    slides: [
      {
        id: 's1',
        timeAgo: '3 h',
        stickerText: '2 a.m. and it compiles',
        glowColor: '#2B2358',
      },
      {
        id: 's2',
        timeAgo: '3 h',
        stickerText: 'Zero TypeScript errors!',
        glowColor: '#1E2D52',
      },
      {
        id: 's3',
        timeAgo: '2 h',
        stickerText: 'Coffee #4 unlocked',
        glowColor: '#36224F',
      },
      {
        id: 's4',
        timeAgo: '1 h',
        stickerText: 'Shipping to prod 🚀',
        glowColor: '#19373A',
      },
    ],
  },
  'meera.ui': {
    handle: 'meera.ui',
    initials: 'MI',
    avatarColor: '#F46D7A',
    slides: [
      {
        id: 'm1',
        timeAgo: '2 h',
        stickerText: 'New spring animation WIP',
        glowColor: '#3D1E3B',
      },
      {
        id: 'm2',
        timeAgo: '1 h',
        stickerText: '60 fps on every swipe',
        glowColor: '#2B2358',
      },
    ],
  },
  'kabir.ml': {
    handle: 'kabir.ml',
    initials: 'KB',
    avatarColor: '#9580FF',
    slides: [
      {
        id: 'k1',
        timeAgo: '4 h',
        stickerText: 'Loss curve finally dropped',
        glowColor: '#251D56',
      },
      {
        id: 'k2',
        timeAgo: '2 h',
        stickerText: 'Benchmarking quantized weights',
        glowColor: '#19353B',
      },
    ],
  },
  'neha.rs': {
    handle: 'neha.rs',
    initials: 'NP',
    avatarColor: '#FBC057',
    slides: [
      {
        id: 'n1',
        timeAgo: '5 h',
        stickerText: 'Borrow checker approved ✓',
        glowColor: '#2B2358',
      },
      {
        id: 'n2',
        timeAgo: '3 h',
        stickerText: 'CLI builds in 120ms',
        glowColor: '#1E332C',
      },
    ],
  },
};

export default function StoryViewerScreen() {
  const { handle } = useLocalSearchParams<{ handle?: string | string[] }>();
  const normalizedHandle = Array.isArray(handle) ? handle[0] : handle;
  const story =
    (normalizedHandle && STORY_DATA[normalizedHandle]) ||
    STORY_DATA['rohan.dev'];

  const [slideIndex, setSlideIndex] = useState(0);
  const [liked, setLiked] = useState(false);
  const [replyText, setReplyText] = useState('');
  const progress = useSharedValue(0);

  const currentSlide = story.slides[slideIndex] ?? story.slides[0];

  const handleClose = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/feed');
    }
  }, []);

  const handlePrevSlide = () => {
    if (slideIndex > 0) {
      setSlideIndex((i) => i - 1);
    }
  };

  const handleNextSlide = useCallback(() => {
    if (slideIndex < story.slides.length - 1) {
      setSlideIndex((i) => i + 1);
    } else {
      handleClose();
    }
  }, [slideIndex, story.slides.length, handleClose]);

  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, {
      duration: 5000,
      easing: Easing.linear,
    });

    const timer = setTimeout(() => {
      handleNextSlide();
    }, 5000);

    return () => clearTimeout(timer);
  }, [slideIndex, progress, handleNextSlide]);

  const activeProgressStyle = useAnimatedStyle(() => ({
    width: `${Math.round(progress.value * 100)}%`,
  }));

  const handleSendReply = () => {
    const clean = replyText.trim();
    if (!clean) return;
    setReplyText('');
    Alert.alert('Reply sent', `Sent to @${story.handle}: "${clean}"`);
  };

  return (
    <View style={styles.root}>
      {/* Background stage */}
      <View style={styles.stage}>
        <View
          style={[
            styles.ambientGlow,
            { backgroundColor: currentSlide.glowColor },
          ]}
        />
        <View style={styles.deskSurface} />
        <View style={styles.illustrationCenter} pointerEvents="none">
          <ReelDeskIllustration />
        </View>

        {/* Left / Right tap zones to step through slides */}
        <View style={styles.tapZones}>
          <Pressable style={styles.tapZone} onPress={handlePrevSlide} />
          <Pressable style={styles.tapZone} onPress={handleNextSlide} />
        </View>
      </View>

      {/* Foreground UI overlay */}
      <SafeAreaView style={styles.overlay} edges={['top', 'bottom']} pointerEvents="box-none">
        {/* Top progress segments + author bar */}
        <View style={styles.topSection}>
          <View style={styles.progressRow}>
            {story.slides.map((slide, idx) => (
              <View key={slide.id} style={styles.progressSegmentTrack}>
                {idx === slideIndex ? (
                  <Animated.View
                    style={[styles.progressSegmentFill, activeProgressStyle]}
                  />
                ) : (
                  <View
                    style={[
                      styles.progressSegmentFill,
                      idx < slideIndex && styles.progressSegmentActive,
                    ]}
                  />
                )}
              </View>
            ))}
          </View>

          <View style={styles.headerRow}>
            <Pressable
              style={styles.authorLeft}
              onPress={() =>
                router.push({
                  pathname: '/user/[handle]',
                  params: { handle: story.handle },
                })
              }
            >
              <Avatar
                initials={story.initials}
                backgroundColor={story.avatarColor}
                size={34}
              />
              <Text style={styles.authorHandle}>{story.handle}</Text>
              <Text style={styles.timeText}>{currentSlide.timeAgo}</Text>
            </Pressable>

            <Pressable onPress={handleClose} hitSlop={12}>
              <Feather name="x" size={22} color={Colors.textPrimary} />
            </Pressable>
          </View>
        </View>

        {/* Bottom sticker + reply bar */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.bottomSection}
          pointerEvents="box-none"
        >
          <Animated.View
            key={currentSlide.id}
            entering={FadeInUp.springify().damping(16)}
            style={styles.stickerPill}
          >
            <Text style={styles.stickerText}>{currentSlide.stickerText}</Text>
          </Animated.View>

          <View style={styles.replyRow}>
            <TextInput
              style={styles.replyInput}
              value={replyText}
              onChangeText={setReplyText}
              placeholder={`Reply to ${story.handle}`}
              placeholderTextColor="#9CA3AF"
              returnKeyType="send"
              onSubmitEditing={handleSendReply}
            />

            <Pressable
              style={({ pressed }) => [
                styles.heartButton,
                liked && styles.heartButtonActive,
                pressed && styles.pressed,
              ]}
              onPress={() => setLiked((prev) => !prev)}
            >
              <HeartIcon
                color={liked ? Colors.accent : Colors.textPrimary}
                size={19}
                filled={liked}
              />
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#192030',
  },
  stage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
  },
  ambientGlow: {
    position: 'absolute',
    top: 90,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    opacity: 0.9,
  },
  deskSurface: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '38%',
    backgroundColor: '#2A2438',
  },
  illustrationCenter: {
    flex: 1,
    paddingBottom: 96,
  },
  tapZones: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
  },
  tapZone: {
    flex: 1,
  },

  // Foreground overlay
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  topSection: {
    paddingTop: 6,
    gap: 14,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
  },
  progressSegmentTrack: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    overflow: 'hidden',
  },
  progressSegmentFill: {
    width: '0%',
    height: '100%',
    backgroundColor: Colors.textPrimary,
  },
  progressSegmentActive: {
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  authorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  authorHandle: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  timeText: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  closeIcon: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '500',
    paddingHorizontal: 4,
  },

  // Bottom sticker + reply bar
  bottomSection: {
    paddingBottom: 12,
    gap: 20,
  },
  stickerPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.accent,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 14,
    transform: [{ rotate: '-2.5deg' }],
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  stickerText: {
    color: Colors.accentText,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  replyInput: {
    flex: 1,
    height: 46,
    borderRadius: 999,
    backgroundColor: 'rgba(13, 15, 20, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 18,
    color: Colors.textPrimary,
    fontSize: 14,
  },
  heartButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(13, 15, 20, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartButtonActive: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(27, 34, 22, 0.9)',
  },
  pressed: {
    opacity: 0.82,
  },
});
