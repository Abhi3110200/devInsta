import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { AuthHeader } from '@/components/AuthHeader';
import { AuthScreenLayout } from '@/components/AuthScreenLayout';
import { FormInput } from '@/components/FormInput';
import { Colors } from '@/constants/colors';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSent, setIsSent] = useState(false);
  const [resentCount, setResentCount] = useState(0);

  const handleBackToSignIn = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/login');
    }
  };

  const handleSendReset = () => {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError('Please enter your email address.');
      return;
    }
    if (!cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setIsSent(true);
  };

  const handleResend = () => {
    setResentCount((count) => count + 1);
  };

  const handleTryAnotherEmail = () => {
    setIsSent(false);
    setResentCount(0);
    setError(null);
  };

  return (
    <AuthScreenLayout onBack={handleBackToSignIn} badgeText="git reset">
      {!isSent ? (
        <>
          <AuthHeader
            title={'Reset your\n'}
            accentWord="password."
            subtitle="Enter the email tied to your account and we'll send you a reset link."
          />

          <View style={styles.form}>
            <FormInput
              label="Email"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                if (error) setError(null);
              }}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={handleSendReset}
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <AppButton
              label="Send reset link"
              onPress={handleSendReset}
              style={styles.submitButton}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerPrompt}>Remembered your password?</Text>
            <Pressable onPress={handleBackToSignIn} hitSlop={8}>
              <Text style={styles.signInLink}>Sign in</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <View style={styles.sentBlock}>
          <View style={styles.statusCard}>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusPillText}>Reset link sent</Text>
            </View>

            <Text style={styles.sentHeadline}>
              Check your <Text style={styles.headlineAccent}>inbox.</Text>
            </Text>

            <Text style={styles.sentDescription}>
              We sent password reset instructions to{' '}
              <Text style={styles.emailHighlight}>{email.trim()}</Text>. Open
              the link to choose a new password.
            </Text>

            {resentCount > 0 ? (
              <Text style={styles.resentNotice}>
                Link resent ({resentCount})
              </Text>
            ) : null}
          </View>

          <View style={styles.sentActions}>
            <AppButton label="Back to sign in" onPress={handleBackToSignIn} />

            <View style={styles.secondaryRow}>
              <AppButton
                label="Resend link"
                variant="secondary"
                style={styles.secondaryButton}
                onPress={handleResend}
              />
              <AppButton
                label="Change email"
                variant="secondary"
                style={styles.secondaryButton}
                onPress={handleTryAnotherEmail}
              />
            </View>
          </View>
        </View>
      )}
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 16,
  },
  errorText: {
    color: Colors.error,
    fontSize: 13,
    fontWeight: '500',
  },
  submitButton: {
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginTop: 24,
  },
  footerPrompt: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  signInLink: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  sentBlock: {
    gap: 20,
  },
  statusCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    padding: 20,
    gap: 12,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    backgroundColor: Colors.statusSurface,
    borderWidth: 1,
    borderColor: Colors.statusBorder,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.accent,
  },
  statusPillText: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  sentHeadline: {
    color: Colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  headlineAccent: {
    color: Colors.accent,
  },
  sentDescription: {
    color: Colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  emailHighlight: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  resentNotice: {
    color: Colors.accent,
    fontSize: 13,
    fontWeight: '500',
  },
  sentActions: {
    gap: 12,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 12,
  },
  secondaryButton: {
    flex: 1,
  },
});
