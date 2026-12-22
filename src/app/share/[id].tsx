import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn } from 'react-native-reanimated';

import { AppBottomSheet } from '@/components/AppBottomSheet';
import { AppButton } from '@/components/AppButton';
import { CodeSnippetMedia } from '@/components/CodeSnippetMedia';
import { DashboardShowcaseMedia } from '@/components/DashboardShowcaseMedia';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';
import { getPostById } from '@/data/posts';

type ShareTarget = {
  id: 'message' | 'email' | 'send' | 'more';
  label: string;
  backgroundColor: string;
};

const SHARE_TARGETS: ShareTarget[] = [
  { id: 'message', label: 'Message', backgroundColor: Colors.accent },
  { id: 'email', label: 'Email', backgroundColor: '#5EEAD4' },
  { id: 'send', label: 'Send to', backgroundColor: '#9580FF' },
  { id: 'more', label: 'More', backgroundColor: '#FBC057' },
];

function ShareTileIcon({ id }: { id: ShareTarget['id'] }) {
  switch (id) {
    case 'message':
      return (
        <Feather name="message-square" size={22} color={Colors.accentText} />
      );
    case 'email':
      return <Feather name="mail" size={22} color={Colors.accentText} />;
    case 'send':
      return <Feather name="send" size={21} color={Colors.accentText} />;
    case 'more':
      return (
        <Feather name="more-horizontal" size={23} color={Colors.accentText} />
      );
  }
}

export default function SharePostScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const postId = Array.isArray(id) ? id[0] : id;
  const post = getPostById(postId ?? 'post-1');

  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const shareUrl = `devinsta.example/p/${post.shareSlug}`;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleClose = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/feed');
    }
  };

  const handleCopyLink = () => {
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const handleSelectTarget = async (target: ShareTarget) => {
    if (target.id === 'more') {
      try {
        await Share.share({
          message: `${post.author}: ${post.caption} https://${shareUrl}`,
        });
      } catch {
        Alert.alert('Share', `https://${shareUrl}`);
      }
      return;
    }

    Alert.alert(
      `Share via ${target.label}`,
      `Ready to send https://${shareUrl} via ${target.label}.`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenTopBar title="Share" onBack={handleClose} />

      {/* Dimmed post preview */}
      <Animated.View
        entering={FadeIn.duration(220)}
        style={styles.previewStage}
      >
        <View style={styles.previewCard} pointerEvents="none">
          {post.mediaType === 'dashboard' ? (
            <DashboardShowcaseMedia />
          ) : (
            <CodeSnippetMedia
              filename={post.filename ?? 'snippet.js'}
              lines={post.codeLines ?? []}
            />
          )}
        </View>
      </Animated.View>

      {/* Gorhom bottom share sheet */}
      <AppBottomSheet onClose={handleClose}>
        <Text style={styles.sheetTitle}>Share this post</Text>

        <View style={styles.targetsRow}>
          {SHARE_TARGETS.map((target) => (
            <Pressable
              key={target.id}
              style={({ pressed }) => [
                styles.targetItem,
                pressed && styles.targetPressed,
              ]}
              onPress={() => handleSelectTarget(target)}
            >
              <View
                style={[
                  styles.targetTile,
                  { backgroundColor: target.backgroundColor },
                ]}
              >
                <ShareTileIcon id={target.id} />
              </View>
              <Text style={styles.targetLabel}>{target.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Link bar */}
        <Pressable
          style={({ pressed }) => [
            styles.linkBar,
            pressed && styles.linkBarPressed,
          ]}
          onPress={handleCopyLink}
        >
          <Feather name="link-2" size={16} color={Colors.textMuted} />
          <Text style={styles.linkText} numberOfLines={1}>
            {shareUrl}
          </Text>
        </Pressable>

        {/* Primary Copy link CTA */}
        <AppButton
          label={copied ? 'Copied!' : 'Copy link'}
          onPress={handleCopyLink}
        />

        {/* Cancel button */}
        <Pressable
          style={({ pressed }) => [
            styles.cancelButton,
            pressed && styles.cancelPressed,
          ]}
          onPress={handleClose}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </Pressable>
      </AppBottomSheet>
    </SafeAreaView>
  );
}

const MONOSPACE_FONT = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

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
    opacity: 0.58,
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
  },
  handleBar: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3B425B',
    marginBottom: 18,
  },
  sheetTitle: {
    color: Colors.textPrimary,
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 18,
  },
  targetsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 20,
  },
  targetItem: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  targetPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.96 }],
  },
  targetTile: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  targetLabel: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },

  // Geometric tile icons
  msgBubble: {
    width: 20,
    height: 16,
    borderRadius: 4,
    borderWidth: 1.8,
    borderColor: Colors.accentText,
    paddingHorizontal: 3,
    justifyContent: 'center',
    gap: 2.5,
  },
  msgLineLong: {
    height: 1.6,
    width: '100%',
    backgroundColor: Colors.accentText,
    borderRadius: 1,
  },
  msgLineShort: {
    height: 1.6,
    width: '65%',
    backgroundColor: Colors.accentText,
    borderRadius: 1,
  },
  msgTail: {
    position: 'absolute',
    bottom: -4,
    left: 3,
    width: 5,
    height: 5,
    borderLeftWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: Colors.accentText,
    backgroundColor: Colors.accent,
    transform: [{ rotate: '-45deg' }],
  },
  mailBox: {
    width: 20,
    height: 15,
    borderRadius: 3,
    borderWidth: 1.8,
    borderColor: Colors.accentText,
    overflow: 'hidden',
    alignItems: 'center',
  },
  mailFlapLeft: {
    position: 'absolute',
    top: 3,
    left: -1,
    width: 12,
    height: 1.8,
    backgroundColor: Colors.accentText,
    transform: [{ rotate: '35deg' }],
  },
  mailFlapRight: {
    position: 'absolute',
    top: 3,
    right: -1,
    width: 12,
    height: 1.8,
    backgroundColor: Colors.accentText,
    transform: [{ rotate: '-35deg' }],
  },
  sendGlyph: {
    color: Colors.accentText,
    fontSize: 18,
    fontWeight: '700',
    transform: [{ rotate: '-28deg' }],
    marginLeft: 2,
    marginBottom: 2,
  },
  moreDotsRow: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  moreDot: {
    width: 3.5,
    height: 3.5,
    borderRadius: 2,
    backgroundColor: Colors.accentText,
  },

  // Link preview bar
  linkBar: {
    height: 50,
    backgroundColor: '#0C0E14',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  linkBarPressed: {
    borderColor: Colors.accent,
  },
  linkIcon: {
    color: Colors.textMuted,
    fontSize: 15,
  },
  linkText: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: MONOSPACE_FONT,
  },
  cancelButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 16,
    paddingBottom: 4,
  },
  cancelPressed: {
    opacity: 0.7,
  },
  cancelText: {
    color: Colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
  },
});
