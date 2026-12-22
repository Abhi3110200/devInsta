import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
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
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { Avatar } from '@/components/Avatar';
import { FormInput } from '@/components/FormInput';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

const AVAILABLE_SKILLS = [
  { label: 'Flutter', color: '#5EEAD4' },
  { label: 'NestJS', color: '#F86E87' },
  { label: 'Figma', color: Colors.accent },
  { label: 'React Native', color: '#9580FF' },
  { label: 'TypeScript', color: '#5EEAD4' },
  { label: 'Rust', color: '#FBC057' },
];

export default function EditProfileScreen() {
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [name, setName] = useState('Aisha Sharma');
  const [handle, setHandle] = useState('aisha.codes');
  const [bio, setBio] = useState('Product designer who codes');
  const [github, setGithub] = useState('github.com/aisha-codes');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'Flutter',
    'NestJS',
    'Figma',
  ]);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/settings');
    }
  };

  const handlePickPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Allow photo library access to update your avatar.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleToggleSkill = (label: string) => {
    setSelectedSkills((prev) =>
      prev.includes(label) ? prev.filter((s) => s !== label) : [...prev, label]
    );
  };

  const handleSave = () => {
    Alert.alert('Profile updated', `Saved changes for @${handle.trim()}.`, [
      { text: 'OK', onPress: handleBack },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Edit profile" onBack={handleBack} />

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
            {/* Avatar picker */}
            <View style={styles.avatarSection}>
              {avatarUri ? (
                <Image
                  source={{ uri: avatarUri }}
                  style={styles.avatarImage}
                  contentFit="cover"
                />
              ) : (
                <Avatar initials="AS" size={84} />
              )}

              <Pressable
                style={({ pressed }) => [
                  styles.changePhotoButton,
                  pressed && styles.pressed,
                ]}
                onPress={handlePickPhoto}
              >
                <Text style={styles.changePhotoText}>Change photo</Text>
              </Pressable>
            </View>

            {/* Fields */}
            <View style={styles.form}>
              <FormInput
                label="Display name"
                value={name}
                onChangeText={setName}
                placeholder="Your name"
              />
              <FormInput
                label="Handle"
                value={handle}
                onChangeText={setHandle}
                placeholder="your.handle"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <FormInput
                label="Bio"
                value={bio}
                onChangeText={setBio}
                placeholder="What do you build?"
              />
              <FormInput
                label="GitHub / Portfolio"
                value={github}
                onChangeText={setGithub}
                placeholder="github.com/username"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {/* Skills selector */}
            <View style={styles.skillsSection}>
              <Text style={styles.sectionLabel}>Stack tags</Text>
              <View style={styles.skillsGrid}>
                {AVAILABLE_SKILLS.map((skill) => {
                  const isSelected = selectedSkills.includes(skill.label);
                  return (
                    <Pressable
                      key={skill.label}
                      style={[
                        styles.skillChip,
                        isSelected && { borderColor: skill.color },
                      ]}
                      onPress={() => handleToggleSkill(skill.label)}
                    >
                      <Text
                        style={[
                          styles.skillText,
                          { color: isSelected ? skill.color : Colors.textMuted },
                        ]}
                      >
                        {skill.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <AppButton label="Save changes" onPress={handleSave} />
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
    paddingTop: 8,
    paddingBottom: 32,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 18,
  },
  avatarSection: {
    alignItems: 'center',
    gap: 12,
  },
  avatarImage: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  changePhotoButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  changePhotoText: {
    color: Colors.accent,
    fontSize: 13,
    fontWeight: '600',
  },
  form: {
    gap: 14,
  },
  skillsSection: {
    gap: 10,
  },
  sectionLabel: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  skillText: {
    fontSize: 13,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.82,
  },
});
