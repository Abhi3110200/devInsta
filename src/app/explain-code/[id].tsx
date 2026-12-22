import { Ionicons } from '@expo/vector-icons';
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
import Animated, { FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CodeSnippetMedia } from '@/components/CodeSnippetMedia';
import { ShareIcon } from '@/components/NavIcons';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';
import { getPostById } from '@/data/posts';

type ExplainMessage = {
  id: string;
  role: 'ai' | 'user';
  text: string;
  highlight?: string;
};

const INITIAL_EXPLANATIONS: ExplainMessage[] = [
  {
    id: 'ai-1',
    role: 'ai',
    text: 'This function waits for a pause before it runs ',
    highlight: 'fn.',
  },
  {
    id: 'ai-2',
    role: 'ai',
    text: 'Each new call cancels the old timer, so only the last one gets through.',
  },
];

function generateReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('cancel')) {
    return 'You can attach a .cancel() method that calls clearTimeout(t) so pending invocations can be aborted on unmount.';
  }
  if (q.includes('react') || q.includes('hook')) {
    return 'In React, store the debounced callback inside useMemo or a useRef so the timer persists across re-renders.';
  }
  if (q.includes('ms') || q.includes('time') || q.includes('delay')) {
    return 'For search inputs, 250–350 ms feels responsive while dramatically cutting down API calls.';
  }
  return 'The closure keeps `t` alive between calls, resetting the timer on every event until `ms` milliseconds pass quietly.';
}

export default function ExplainCodeScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const postId = Array.isArray(id) ? id[0] : id;
  const post = getPostById(postId ?? 'post-2');

  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [messages, setMessages] =
    useState<ExplainMessage[]>(INITIAL_EXPLANATIONS);
  const [question, setQuestion] = useState('');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/feed');
    }
  };

  const handleAsk = () => {
    const clean = question.trim();
    if (!clean) return;

    const userMsg: ExplainMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
    };
    const aiMsg: ExplainMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'ai',
      text: generateReply(clean),
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setQuestion('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Explain code" onBack={handleBack} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {/* Code snippet being explained */}
            <CodeSnippetMedia
              filename={post.filename ?? 'debounce.js'}
              lines={post.codeLines ?? []}
            />

            {/* AI explanation bubbles */}
            <View style={styles.messagesList}>
              {messages.map((msg, index) => {
                if (msg.role === 'user') {
                  return (
                    <Animated.View
                      key={msg.id}
                      entering={FadeInUp.springify()}
                      style={styles.userRow}
                    >
                      <View style={styles.userBubble}>
                        <Text style={styles.userText}>{msg.text}</Text>
                      </View>
                    </Animated.View>
                  );
                }

                return (
                  <Animated.View
                    key={msg.id}
                    entering={FadeInUp.springify().delay(
                      index < 2 ? index * 100 : 0
                    )}
                    style={styles.aiRow}
                  >
                    <View style={styles.aiAvatar}>
                      <Ionicons
                        name="sparkles-outline"
                        size={17}
                        color={Colors.accentText}
                      />
                    </View>
                    <View style={styles.aiBubble}>
                      <Text style={styles.aiText}>
                        {msg.text}
                        {msg.highlight ? (
                          <Text style={styles.aiHighlight}>
                            {msg.highlight}
                          </Text>
                        ) : null}
                      </Text>
                    </View>
                  </Animated.View>
                );
              })}
            </View>

            <Text style={styles.disclaimer}>
              AI answers can be wrong. Test the code before you use it.
            </Text>
          </View>
        </ScrollView>

        {/* Bottom ask composer */}
        <View style={styles.composerBar}>
          <View style={styles.composerInner}>
            <TextInput
              style={styles.input}
              value={question}
              onChangeText={setQuestion}
              placeholder="Ask about this code"
              placeholderTextColor={Colors.placeholder}
              returnKeyType="send"
              onSubmitEditing={handleAsk}
            />

            <Pressable
              style={({ pressed }) => [
                styles.sendButton,
                pressed && styles.pressed,
              ]}
              onPress={handleAsk}
            >
              <ShareIcon color={Colors.accentText} size={17} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 4,
    paddingBottom: 24,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 16,
  },
  messagesList: {
    gap: 14,
  },
  aiRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  aiAvatar: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: '#8F7BFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  aiBubble: {
    flex: 1,
    backgroundColor: '#191D2A',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  aiText: {
    color: '#F3F4F6',
    fontSize: 14,
    lineHeight: 21,
  },
  aiHighlight: {
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  userBubble: {
    maxWidth: '82%',
    backgroundColor: Colors.accent,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  userText: {
    color: Colors.accentText,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  disclaimer: {
    color: Colors.placeholder,
    fontSize: 11.5,
    textAlign: 'center',
    marginTop: 2,
  },

  // Bottom composer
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
    maxWidth: 432,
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
