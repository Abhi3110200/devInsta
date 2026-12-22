import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { AuthHeader } from '@/components/AuthHeader';
import { AuthScreenLayout } from '@/components/AuthScreenLayout';
import { FormInput } from '@/components/FormInput';
import {
  SocialAuthButtons,
  type SocialProvider,
} from '@/components/SocialAuthButtons';
import { Colors } from '@/constants/colors';

export default function SignUpScreen() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleGoToSignIn = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/login');
    }
  };

  const handleSignUp = () => {
    const cleanUsername = username.trim().replace(/^@/, '');
    const cleanEmail = email.trim();

    if (!cleanUsername || !cleanEmail || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (!cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError(null);
    Alert.alert('Account created', `Welcome to devInsta, @${cleanUsername}!`, [
      { text: 'OK', onPress: () => router.replace('/login') },
    ]);
  };

  const handleSocialSignUp = (provider: SocialProvider) => {
    Alert.alert(`${provider} Sign Up`, `Continue with ${provider} tapped.`);
  };

  return (
    <AuthScreenLayout onBack={handleGoToSignIn} badgeText="git init">
      <AuthHeader
        title={'Create your\n'}
        accentWord="account."
        subtitle="Share code, projects and reels with developers."
      />

      <View style={styles.form}>
        <FormInput
          label="Username"
          value={username}
          onChangeText={(value) => {
            setUsername(value);
            if (error) setError(null);
          }}
          placeholder="@devhandle"
          autoCapitalize="none"
          autoComplete="username"
          autoCorrect={false}
          returnKeyType="next"
        />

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
          returnKeyType="next"
        />

        <FormInput
          label="Password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            if (error) setError(null);
          }}
          placeholder="At least 6 characters"
          showPasswordToggle
          autoCapitalize="none"
          autoComplete="new-password"
          autoCorrect={false}
          returnKeyType="next"
        />

        <FormInput
          label="Confirm password"
          value={confirmPassword}
          onChangeText={(value) => {
            setConfirmPassword(value);
            if (error) setError(null);
          }}
          placeholder="Re-enter your password"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="new-password"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={handleSignUp}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <AppButton
          label="Create account"
          onPress={handleSignUp}
          style={styles.submitButton}
        />

        <SocialAuthButtons
          onSelectProvider={handleSocialSignUp}
          showDivider
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerPrompt}>Already have an account?</Text>
        <Pressable onPress={handleGoToSignIn} hitSlop={8}>
          <Text style={styles.signInLink}>Sign in</Text>
        </Pressable>
      </View>
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 15,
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
    marginTop: 22,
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
});
