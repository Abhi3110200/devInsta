import { Ionicons } from '@expo/vector-icons';
import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetTextInput,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { type RefObject, useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { Colors } from '@/constants/colors';
import {
  type AiPostSuggestion,
  type AiReelScript,
  generateCodePost,
  generatePostCaption,
  generateReelScript,
  improveCodeSnippet,
} from '@/services/devAi';

export type AiSheetMode = 'media-post' | 'code-post' | 'reel';

type AiCreatorSheetProps = {
  sheetRef: RefObject<BottomSheetModal | null>;
  mode: AiSheetMode;
  currentCode?: string;
  currentFilename?: string;
  mediaCount?: number;
  onApplyPost?: (suggestion: AiPostSuggestion) => void;
  onApplyReel?: (script: AiReelScript) => void;
};

type QuickAction = {
  id: string;
  label: string;
};

const QUICK_ACTIONS: Record<AiSheetMode, QuickAction[]> = {
  'media-post': [
    { id: 'caption', label: 'Write dev caption & #tags' },
    { id: 'launch', label: 'Launch announcement' },
  ],
  'code-post': [
    { id: 'generate-code', label: 'Generate TS snippet' },
    { id: 'improve-code', label: 'Polish my code' },
    { id: 'caption', label: 'Write caption & #tags' },
  ],
  reel: [
    { id: 'script', label: '45s Hook + Script' },
    { id: 'caption', label: 'Viral dev reel caption' },
  ],
};

export function AiCreatorSheet({
  sheetRef,
  mode,
  currentCode = '',
  currentFilename = 'snippet.ts',
  mediaCount = 1,
  onApplyPost,
  onApplyReel,
}: AiCreatorSheetProps) {
  const insets = useSafeAreaInsets();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [postResult, setPostResult] = useState<AiPostSuggestion | null>(null);
  const [reelResult, setReelResult] = useState<AiReelScript | null>(null);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.62}
      />
    ),
    []
  );

  const runAction = async (actionId: string) => {
    setLoading(true);
    setPostResult(null);
    setReelResult(null);

    try {
      if (mode === 'reel') {
        const res = await generateReelScript(prompt);
        setReelResult(res);
      } else if (actionId === 'generate-code') {
        const res = await generateCodePost(prompt || 'debounce hook');
        setPostResult(res);
      } else if (actionId === 'improve-code') {
        const res = await improveCodeSnippet(currentCode, currentFilename);
        setPostResult(res);
      } else {
        const res = await generatePostCaption({
          prompt:
            actionId === 'launch' && !prompt.trim()
              ? 'a brand new developer feature'
              : prompt,
          mode: mode === 'code-post' ? 'code' : 'media',
          filename: currentFilename,
          mediaCount,
        });
        setPostResult(res);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (mode === 'reel' && reelResult) {
      onApplyReel?.(reelResult);
    } else if (postResult) {
      onApplyPost?.(postResult);
    }
    sheetRef.current?.dismiss();
  };

  const title =
    mode === 'reel'
      ? 'AI Reel Director'
      : mode === 'code-post'
        ? 'AI Code Copilot'
        : 'AI Post Assistant';

  const placeholder =
    mode === 'reel'
      ? 'e.g. swipe card animation in 40s...'
      : mode === 'code-post'
        ? 'e.g. throttle helper or retry fetch...'
        : 'e.g. dark analytics dashboard in Expo...';

  return (
    <BottomSheetModal
      ref={sheetRef}
      enableDynamicSizing
      enablePanDownToClose
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      backdropComponent={renderBackdrop}
      backgroundStyle={styles.background}
      handleIndicatorStyle={styles.handleIndicator}
    >
      <BottomSheetView
        style={[
          styles.container,
          { paddingBottom: Math.max(insets.bottom, 20) + 10 },
        ]}
      >
        <View style={styles.inner}>
          {/* Header */}
          <View style={styles.headerRow}>
            <View style={styles.aiBadge}>
              <Ionicons
                name="sparkles-outline"
                size={16}
                color={Colors.accentText}
              />
            </View>
            <View>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.subtitle}>
                Generate hooks, captions, tags, or clean code
              </Text>
            </View>
          </View>

          {/* Prompt input */}
          <BottomSheetTextInput
            style={styles.promptInput}
            value={prompt}
            onChangeText={setPrompt}
            placeholder={placeholder}
            placeholderTextColor={Colors.placeholder}
            returnKeyType="done"
          />

          {/* Quick action chips */}
          <View style={styles.chipsRow}>
            {QUICK_ACTIONS[mode].map((action) => (
              <Pressable
                key={action.id}
                style={({ pressed }) => [
                  styles.chip,
                  pressed && styles.chipPressed,
                ]}
                onPress={() => runAction(action.id)}
              >
                <Ionicons name="sparkles" size={12} color="#B4A6FF" />
                <Text style={styles.chipText}>{action.label}</Text>
              </Pressable>
            ))}
          </View>

          {/* Loading / Output preview */}
          {loading ? (
            <View style={styles.loadingCard}>
              <ActivityIndicator color={Colors.accent} />
              <Text style={styles.loadingText}>Generating with Dev AI...</Text>
            </View>
          ) : null}

          {postResult ? (
            <View style={styles.resultCard}>
              {postResult.filename ? (
                <Text style={styles.resultLabel}>
                  File: {postResult.filename}
                </Text>
              ) : null}
              {postResult.code ? (
                <Text style={styles.resultCode} numberOfLines={6}>
                  {postResult.code}
                </Text>
              ) : null}
              <Text style={styles.resultBody}>{postResult.caption}</Text>

              <AppButton label="Apply to post" onPress={handleApply} />
            </View>
          ) : null}

          {reelResult ? (
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>TELEPROMPTER SCRIPT</Text>
              <Text style={styles.resultBody}>{reelResult.hook}</Text>
              <Text style={styles.resultBody}>{reelResult.demo}</Text>
              <Text style={styles.resultBody}>{reelResult.cta}</Text>
              <Text style={styles.resultCaption}>{reelResult.caption}</Text>

              <AppButton
                label="Use script & caption"
                onPress={handleApply}
              />
            </View>
          ) : null}
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  background: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: Colors.border,
  },
  handleIndicator: {
    backgroundColor: '#3B425B',
    width: 42,
    height: 4,
    borderRadius: 2,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  inner: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    gap: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  aiBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#8F7BFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: 12.5,
  },
  promptInput: {
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    color: Colors.textPrimary,
    fontSize: 14,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#17182B',
    borderWidth: 1,
    borderColor: '#5B4EC8',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipPressed: {
    backgroundColor: '#232442',
  },
  chipText: {
    color: Colors.textPrimary,
    fontSize: 12.5,
    fontWeight: '600',
  },
  loadingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.background,
    borderRadius: 16,
    paddingVertical: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  loadingText: {
    color: Colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: '#0E111A',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  resultLabel: {
    color: '#B4A6FF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  resultCode: {
    color: '#5EEAD4',
    fontSize: 12,
    lineHeight: 18,
    backgroundColor: '#141824',
    padding: 10,
    borderRadius: 10,
  },
  resultBody: {
    color: '#E5E7EB',
    fontSize: 13.5,
    lineHeight: 19,
  },
  resultCaption: {
    color: Colors.accent,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 19,
  },
});
