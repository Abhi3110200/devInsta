import { router, useLocalSearchParams } from 'expo-router';
import { type ComponentRef, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ShareIcon } from '@/components/NavIcons';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type CodeSpan = {
  text: string;
  tone?: 'keyword' | 'fn' | 'plain';
};

type ChatMessage =
  | {
      id: string;
      sender: 'them' | 'me';
      kind: 'text';
      text: string;
    }
  | {
      id: string;
      sender: 'them' | 'me';
      kind: 'shared-post';
      postId: string;
      label: string;
    }
  | {
      id: string;
      sender: 'them' | 'me';
      kind: 'code';
      tokens: CodeSpan[];
    };

const TOKEN_COLORS: Record<NonNullable<CodeSpan['tone']>, string> = {
  keyword: '#9580FF',
  fn: '#5EEAD4',
  plain: '#E5E7EB',
};

const INITIAL_CONVERSATIONS: Record<string, ChatMessage[]> = {
  'rohan.dev': [
    {
      id: 'm-1',
      sender: 'them',
      kind: 'text',
      text: 'Your dashboard post is great. How did you do the ring chart?',
    },
    {
      id: 'm-2',
      sender: 'me',
      kind: 'text',
      text: 'Thanks! A custom painter in Flutter.',
    },
    {
      id: 'm-3',
      sender: 'me',
      kind: 'shared-post',
      postId: 'post-1',
      label: 'Shared a post by aisha.codes',
    },
    {
      id: 'm-4',
      sender: 'them',
      kind: 'text',
      text: 'Nice. Here is the debounce call I use.',
    },
    {
      id: 'm-5',
      sender: 'them',
      kind: 'code',
      tokens: [
        { text: 'const', tone: 'keyword' },
        { text: ' search = ', tone: 'plain' },
        { text: 'debounce', tone: 'fn' },
        { text: '(run, 300);', tone: 'plain' },
      ],
    },
  ],
  'meera.ui': [
    {
      id: 'u-1',
      sender: 'them',
      kind: 'text',
      text: 'That transition looks smooth!',
    },
    {
      id: 'u-2',
      sender: 'me',
      kind: 'text',
      text: 'Appreciate it — tuned the spring damping twice.',
    },
  ],
  'kabir.ml': [
    {
      id: 'k-1',
      sender: 'them',
      kind: 'text',
      text: 'Can you review my model card?',
    },
    {
      id: 'k-2',
      sender: 'me',
      kind: 'text',
      text: 'Sure, send over the repo link!',
    },
  ],
  'neha.dev': [
    {
      id: 'n-1',
      sender: 'them',
      kind: 'text',
      text: 'Shared a reel with you — check out the swipe physics.',
    },
  ],
};

function SharedDashboardCard({
  label,
  postId,
}: {
  label: string;
  postId: string;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.sharedCard, pressed && styles.pressed]}
      onPress={() => router.push({ pathname: '/post/[id]', params: { id: postId } })}
    >
      <View style={styles.sharedBackdrop}>
        <View style={styles.sharedGlow} />
        <View style={styles.sharedWindow}>
          <View style={styles.sharedDots}>
            <View style={[styles.sharedDot, { backgroundColor: '#F87171' }]} />
            <View style={[styles.sharedDot, { backgroundColor: '#FACC15' }]} />
            <View
              style={[styles.sharedDot, { backgroundColor: Colors.accent }]}
            />
          </View>

          <View style={styles.sharedMetrics}>
            <View style={styles.sharedMetricCard}>
              <View style={[styles.sharedMuted, { width: '58%' }]} />
              <View
                style={[styles.sharedBar, { backgroundColor: Colors.accent }]}
              />
            </View>
            <View style={styles.sharedMetricCard}>
              <View style={[styles.sharedMuted, { width: '64%' }]} />
              <View
                style={[styles.sharedBar, { backgroundColor: '#5EEAD4' }]}
              />
            </View>
            <View style={styles.sharedMetricCard}>
              <View style={[styles.sharedMuted, { width: '52%' }]} />
              <View
                style={[styles.sharedBar, { backgroundColor: '#9580FF' }]}
              />
            </View>
          </View>

          <View style={styles.sharedCharts}>
            <View style={styles.sharedBarBox}>
              {[18, 28, 22, 36, 30, 42].map((h, i) => (
                <View
                  key={i}
                  style={[
                    styles.sharedChartBar,
                    {
                      height: h,
                      backgroundColor: i === 5 ? Colors.accent : '#8B7CF6',
                    },
                  ]}
                />
              ))}
            </View>
            <View style={styles.sharedDonutBox}>
              <View style={styles.sharedDonut} />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.sharedFooter}>
        <Text style={styles.sharedFooterText}>{label}</Text>
      </View>
    </Pressable>
  );
}

export default function ChatScreen() {
  const { handle } = useLocalSearchParams<{ handle?: string | string[] }>();
  const chatHandle =
    (Array.isArray(handle) ? handle[0] : handle) || 'rohan.dev';

  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(
    INITIAL_CONVERSATIONS[chatHandle] ?? INITIAL_CONVERSATIONS['rohan.dev']
  );
  const [draft, setDraft] = useState('');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/messages');
    }
  };

  const handleSend = () => {
    const clean = draft.trim();
    if (!clean) return;

    const isCode = clean.startsWith('`') && clean.endsWith('`') && clean.length > 2;
    const nextMessage: ChatMessage = isCode
      ? {
          id: `msg-${Date.now()}`,
          sender: 'me',
          kind: 'code',
          tokens: [{ text: clean.slice(1, -1), tone: 'fn' }],
        }
      : {
          id: `msg-${Date.now()}`,
          sender: 'me',
          kind: 'text',
          text: clean,
        };

    setMessages((prev) => [...prev, nextMessage]);
    setDraft('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 60);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title={chatHandle} onBack={handleBack} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.messagesContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.messagesInner}>
            {messages.map((msg) => {
              const isMe = msg.sender === 'me';

              if (msg.kind === 'shared-post') {
                return (
                  <View
                    key={msg.id}
                    style={[styles.row, isMe ? styles.rowRight : styles.rowLeft]}
                  >
                    <SharedDashboardCard
                      label={msg.label}
                      postId={msg.postId}
                    />
                  </View>
                );
              }

              if (msg.kind === 'code') {
                return (
                  <View
                    key={msg.id}
                    style={[styles.row, isMe ? styles.rowRight : styles.rowLeft]}
                  >
                    <View style={styles.codeBubble}>
                      <Text style={styles.codeText}>
                        {msg.tokens.map((tok, idx) => (
                          <Text
                            key={idx}
                            style={{ color: TOKEN_COLORS[tok.tone ?? 'plain'] }}
                          >
                            {tok.text}
                          </Text>
                        ))}
                      </Text>
                    </View>
                  </View>
                );
              }

              return (
                <View
                  key={msg.id}
                  style={[styles.row, isMe ? styles.rowRight : styles.rowLeft]}
                >
                  <View
                    style={[
                      styles.textBubble,
                      isMe ? styles.bubbleMe : styles.bubbleThem,
                    ]}
                  >
                    <Text
                      style={[
                        styles.bubbleText,
                        isMe ? styles.bubbleTextMe : styles.bubbleTextThem,
                      ]}
                    >
                      {msg.text}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>

        {/* Bottom message composer */}
        <View style={styles.composerBar}>
          <View style={styles.composerInner}>
            <TextInput
              style={styles.input}
              value={draft}
              onChangeText={setDraft}
              placeholder={`Message ${chatHandle}`}
              placeholderTextColor={Colors.placeholder}
              returnKeyType="send"
              onSubmitEditing={handleSend}
            />

            <Pressable
              style={({ pressed }) => [
                styles.sendButton,
                pressed && styles.pressed,
              ]}
              onPress={handleSend}
            >
              <ShareIcon color={Colors.accentText} size={17} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  messagesContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 20,
  },
  messagesInner: {
    width: '100%',
    maxWidth: 436,
    alignSelf: 'center',
    gap: 12,
  },
  row: {
    width: '100%',
    flexDirection: 'row',
  },
  rowLeft: {
    justifyContent: 'flex-start',
  },
  rowRight: {
    justifyContent: 'flex-end',
  },
  textBubble: {
    maxWidth: '82%',
    borderRadius: 18,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  bubbleThem: {
    backgroundColor: '#191D2A',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  bubbleMe: {
    backgroundColor: Colors.accent,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 20,
  },
  bubbleTextThem: {
    color: '#F3F4F6',
  },
  bubbleTextMe: {
    color: Colors.accentText,
    fontWeight: '600',
  },

  // Code snippet bubble
  codeBubble: {
    maxWidth: '86%',
    backgroundColor: '#0E111A',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  codeText: {
    fontFamily: MONOSPACE_FONT,
    fontSize: 13,
    lineHeight: 19,
  },

  // Shared post card bubble
  sharedCard: {
    width: 236,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  sharedBackdrop: {
    backgroundColor: '#191438',
    padding: 10,
    position: 'relative',
    overflow: 'hidden',
  },
  sharedGlow: {
    position: 'absolute',
    top: -18,
    right: -16,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#2A235C',
    opacity: 0.75,
  },
  sharedWindow: {
    backgroundColor: '#10131F',
    borderRadius: 11,
    padding: 9,
    gap: 7,
  },
  sharedDots: {
    flexDirection: 'row',
    gap: 4,
  },
  sharedDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  sharedMetrics: {
    flexDirection: 'row',
    gap: 5,
  },
  sharedMetricCard: {
    flex: 1,
    backgroundColor: '#181C2A',
    borderRadius: 6,
    padding: 5,
    gap: 4,
  },
  sharedMuted: {
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#3B425B',
  },
  sharedBar: {
    height: 5,
    width: '80%',
    borderRadius: 2.5,
  },
  sharedCharts: {
    flexDirection: 'row',
    gap: 6,
    height: 62,
  },
  sharedBarBox: {
    flex: 1.55,
    backgroundColor: '#161A28',
    borderRadius: 8,
    paddingHorizontal: 7,
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  sharedChartBar: {
    flex: 1,
    borderRadius: 2.5,
  },
  sharedDonutBox: {
    flex: 1,
    backgroundColor: '#161A28',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sharedDonut: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 4,
    borderColor: Colors.accent,
    borderLeftColor: '#262C40',
  },
  sharedFooter: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: Colors.surface,
  },
  sharedFooterText: {
    color: '#D1D5DB',
    fontSize: 12,
    fontWeight: '500',
  },

  // Composer bar
  composerBar: {
    backgroundColor: '#11141C',
    borderTopWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
  },
  composerInner: {
    width: '100%',
    maxWidth: 436,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 46,
    borderRadius: 999,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 18,
    color: Colors.textPrimary,
    fontSize: 14,
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.84,
  },
});
