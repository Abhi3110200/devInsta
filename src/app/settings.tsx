import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type ToggleRowProps = {
  label: string;
  value: boolean;
  onValueChange: (val: boolean) => void;
};

function ToggleRow({ label, value, onValueChange }: ToggleRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: '#353B4F', true: '#78B91C' }}
        thumbColor="#FFFFFF"
        ios_backgroundColor="#353B4F"
      />
    </View>
  );
}

type NavRowProps = {
  label: string;
  onPress: () => void;
};

function NavRow({ label, onPress }: NavRowProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={onPress}
    >
      <Text style={styles.rowLabel}>{label}</Text>
      <Feather name="chevron-right" size={18} color={Colors.textMuted} />
    </Pressable>
  );
}

export default function SettingsScreen() {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [privateAccount, setPrivateAccount] = useState(false);
  const [autoplayReels, setAutoplayReels] = useState(true);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/profile');
    }
  };

  const handleSignOut = () => {
    router.replace('/login');
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete account?',
      'This will permanently remove your devInsta profile, posts, and reels.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => router.replace('/login'),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Settings" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Toggles card */}
          <View style={styles.card}>
            <ToggleRow
              label="Push notifications"
              value={pushNotifications}
              onValueChange={setPushNotifications}
            />
            <ToggleRow
              label="Private account"
              value={privateAccount}
              onValueChange={setPrivateAccount}
            />
            <ToggleRow
              label="Autoplay reels"
              value={autoplayReels}
              onValueChange={setAutoplayReels}
            />
          </View>

          {/* Navigation links card */}
          <View style={styles.card}>
            <NavRow
              label="Edit profile"
              onPress={() => router.push('/edit-profile')}
            />
            <NavRow
              label="Blocked users"
              onPress={() => router.push('/blocked-users')}
            />
            <NavRow
              label="Saved items"
              onPress={() => router.push('/saved')}
            />
            <NavRow
              label="Help and feedback"
              onPress={() => router.push('/help')}
            />
          </View>

          {/* Sign out & Delete account */}
          <View style={styles.actions}>
            <AppButton
              label="Sign out"
              variant="secondary"
              onPress={handleSignOut}
            />

            <Pressable
              style={({ pressed }) => [
                styles.deleteButton,
                pressed && styles.deleteButtonPressed,
              ]}
              onPress={handleDeleteAccount}
            >
              <Text style={styles.deleteButtonText}>Delete account</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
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
    gap: 16,
  },
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
  },
  rowPressed: {
    opacity: 0.72,
  },
  rowLabel: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '500',
  },
  actions: {
    gap: 12,
    marginTop: 2,
  },
  deleteButton: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#151018',
    borderWidth: 1,
    borderColor: '#5B2837',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonPressed: {
    backgroundColor: '#211520',
  },
  deleteButtonText: {
    color: '#F86E87',
    fontSize: 15,
    fontWeight: '700',
  },
});
