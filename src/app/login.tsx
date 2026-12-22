import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { AuthHeader } from '@/components/AuthHeader';
import { AuthScreenLayout } from '@/components/AuthScreenLayout';
import { FormInput } from '@/components/FormInput';
import { LoginHeroIllustration } from '@/components/LoginHeroIllustration';
import {
  SocialAuthButtons,
  type SocialProvider,
} from '@/components/SocialAuthButtons';
import { Colors } from '@/constants/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignIn = () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing details', 'Please enter your email and password.');
      return;
    }
    router.replace('/feed');
  };

  const handleSocialLogin = (provider: SocialProvider) => {
    Alert.alert(`${provider} Sign In`, `Continue with ${provider}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Continue', onPress: () => router.replace('/feed') },
    ]);
  };

  return (
    <AuthScreenLayout>
      <LoginHeroIllustration />

      <AuthHeader
        title={'Show what\nyou '}
        accentWord="build."
        subtitle="Posts, snippets and reels from developers."
        titleSize={38}
      />

      <View style={styles.form}>
        <FormInput
          label="Email"
          value={email}
          onChangeText={setEmail}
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
          onChangeText={setPassword}
          placeholder="Your password"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="password"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={handleSignIn}
        />

        <AppButton
          label="Sign in"
          onPress={handleSignIn}
          style={styles.submitButton}
        />

        <SocialAuthButtons onSelectProvider={handleSocialLogin} />
      </View>

      <View style={styles.footer}>
        <Pressable onPress={() => router.push('/forgot-password')} hitSlop={8}>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/signup')} hitSlop={8}>
          <Text style={styles.createAccountText}>Create account</Text>
        </Pressable>
      </View>
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 16,
  },
  submitButton: {
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 22,
  },
  forgotText: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  createAccountText: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
});
