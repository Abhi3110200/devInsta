import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';

import { AppBottomSheet } from '@/components/AppBottomSheet';
import { AppButton } from '@/components/AppButton';
import { CodeSnippetMedia } from '@/components/CodeSnippetMedia';
import { DashboardShowcaseMedia } from '@/components/DashboardShowcaseMedia';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';
import { getPostById } from '@/data/posts';

const REPORT_REASONS = [
  'Spam or scam',
  'Harassment or hate',
  'Stolen code or content',
  'Something else',
] as const;

export default function PostOptionsScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const postId = Array.isArray(id) ? id[0] : id;
  const post = getPostById(postId ?? 'post-2');

  const [selectedReason, setSelectedReason] = useState<string>(
    REPORT_REASONS[0]
  );

  const handleClose = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/feed');
    }
  };

  const handleSendReport = () => {
    Alert.alert(
      'Report submitted',
      `Thanks for letting us know. We'll review this post for "${selectedReason}".`,
      [{ text: 'Done', onPress: handleClose }]
    );
  };

  const handleBlockUser = () => {
    Alert.alert(
      `Block ${post.author}?`,
      `You won't see posts, reels, or messages from ${post.author}.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Block',
          style: 'destructive',
          onPress: handleClose,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenTopBar title="Post options" onBack={handleClose} />

      {/* Dimmed post preview */}
      <Animated.View
        entering={FadeIn.duration(220)}
        style={styles.previewStage}
      >
        <View style={styles.previewCard} pointerEvents="none">
          {post.mediaType === 'dashboard' ? (
            <DashboardShowcaseMedia showCarouselControls={false} />
          ) : (
            <CodeSnippetMedia
              filename={post.filename ?? 'snippet.js'}
              lines={post.codeLines ?? []}
            />
          )}
        </View>
      </Animated.View>

      {/* Gorhom report bottom sheet */}
      <AppBottomSheet onClose={handleClose}>
        <View style={styles.sheetInner}>
          <Text style={styles.sheetTitle}>Report this post</Text>

          <View style={styles.reasonsList}>
            {REPORT_REASONS.map((reason) => {
              const isSelected = selectedReason === reason;
              return (
                <Pressable
                  key={reason}
                  style={({ pressed }) => [
                    styles.reasonRow,
                    isSelected && styles.reasonRowSelected,
                    pressed && styles.pressed,
                  ]}
                  onPress={() => setSelectedReason(reason)}
                >
                  <Text style={styles.reasonText}>{reason}</Text>
                  <View
                    style={[
                      styles.radioOuter,
                      isSelected && styles.radioOuterSelected,
                    ]}
                  >
                    <View
                      style={[
                        styles.radioDot,
                        isSelected && styles.radioDotSelected,
                      ]}
                    />
                  </View>
                </Pressable>
              );
            })}
          </View>

          <AppButton label="Send report" onPress={handleSendReport} />

          <Pressable
            style={({ pressed }) => [
              styles.blockButton,
              pressed && styles.blockButtonPressed,
            ]}
            onPress={handleBlockUser}
          >
            <Text style={styles.blockButtonText}>Block {post.author}</Text>
          </Pressable>
        </View>
      </AppBottomSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  previewStage: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingHorizontal: 26,
    paddingTop: 12,
  },
  previewCard: {
    width: '100%',
    maxWidth: 380,
    alignSelf: 'center',
    opacity: 0.56,
    transform: [{ scale: 0.96 }],
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.border,
    paddingTop: 12,
    paddingBottom: 28,
    paddingHorizontal: 20,
  },
  sheetInner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    gap: 12,
  },
  handleBar: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3B425B',
    marginBottom: 4,
  },
  sheetTitle: {
    color: Colors.textPrimary,
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 4,
  },
  reasonsList: {
    gap: 10,
    marginBottom: 4,
  },
  reasonRow: {
    height: 50,
    borderRadius: 14,
    backgroundColor: '#0C0E14',
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reasonRowSelected: {
    borderColor: Colors.accent,
  },
  reasonText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '500',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterSelected: {
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  radioDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.textPrimary,
  },
  radioDotSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.accent,
  },
  blockButton: {
    height: 50,
    borderRadius: 14,
    backgroundColor: '#151018',
    borderWidth: 1,
    borderColor: '#5B2837',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blockButtonPressed: {
    backgroundColor: '#211520',
  },
  blockButtonText: {
    color: '#F86E87',
    fontSize: 15,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.84,
  },
});
