import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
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

import { AppButton } from '@/components/AppButton';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type FeedbackType = 'Bug' | 'Feature' | 'Other';

const FAQS = [
  {
    id: 'faq-1',
    question: 'How do I share a syntax-highlighted code snippet?',
    answer:
      'Open the Create tab, switch the top toggle to Code, enter a filename like debounce.js, and publish.',
  },
  {
    id: 'faq-2',
    question: 'How do weekly challenges work?',
    answer:
      'Record or upload a reel under 60 seconds with the active challenge hashtag to appear on the Leaderboard.',
  },
  {
    id: 'faq-3',
    question: 'How does Explain this code work?',
    answer:
      'Tap Explain this code on any code post to get a quick breakdown and ask follow-up questions about the snippet.',
  },
];

export default function HelpFeedbackScreen() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('Feature');
  const [message, setMessage] = useState('');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/settings');
    }
  };

  const handleSend = () => {
    if (!message.trim()) {
      Alert.alert('Add details', 'Write a short note before sending feedback.');
      return;
    }

    setMessage('');
    Alert.alert(
      'Feedback received',
      `Thanks! Your ${feedbackType.toLowerCase()} note has been sent to the devInsta team.`
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Help & feedback" onBack={handleBack} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {/* FAQs */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Quick answers</Text>
              <View style={styles.card}>
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <Pressable
                      key={faq.id}
                      style={[
                        styles.faqItem,
                        idx < FAQS.length - 1 && styles.faqDivider,
                      ]}
                      onPress={() =>
                        setOpenFaqId((prev) =>
                          prev === faq.id ? null : faq.id
                        )
                      }
                    >
                      <View style={styles.faqHeader}>
                        <Text style={styles.faqQuestion}>{faq.question}</Text>
                        <Feather
                          name={isOpen ? 'chevron-up' : 'chevron-down'}
                          size={17}
                          color={Colors.textMuted}
                        />
                      </View>
                      {isOpen ? (
                        <Text style={styles.faqAnswer}>{faq.answer}</Text>
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Send feedback */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Send feedback</Text>

              <View style={styles.typeRow}>
                {(['Bug', 'Feature', 'Other'] as const).map((type) => {
                  const isActive = feedbackType === type;
                  return (
                    <Pressable
                      key={type}
                      style={[
                        styles.typeChip,
                        isActive && styles.typeChipActive,
                      ]}
                      onPress={() => setFeedbackType(type)}
                    >
                      <Text
                        style={[
                          styles.typeText,
                          isActive && styles.typeTextActive,
                        ]}
                      >
                        {type}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <TextInput
                style={styles.textArea}
                value={message}
                onChangeText={setMessage}
                placeholder="Tell us what we should improve or fix..."
                placeholderTextColor={Colors.placeholder}
                multiline
                textAlignVertical="top"
              />

              <AppButton label="Send feedback" onPress={handleSend} />
            </View>
          </View>
        </ScrollView>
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
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 32,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 22,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    paddingHorizontal: 16,
  },
  faqItem: {
    paddingVertical: 14,
    gap: 8,
  },
  faqDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  faqQuestion: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
  },
  faqAnswer: {
    color: Colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  typeChip: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeChipActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  typeText: {
    color: Colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  typeTextActive: {
    color: Colors.accentText,
    fontWeight: '700',
  },
  textArea: {
    minHeight: 110,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 14,
    color: Colors.textPrimary,
    fontSize: 14,
    lineHeight: 20,
  },
});
