import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { ProfileGridTiles } from '@/components/ProfileGridTiles';
import { Colors } from '@/constants/colors';

const SKILLS = [
  { label: 'Flutter', color: '#5EEAD4' },
  { label: 'NestJS', color: '#F86E87' },
  { label: 'Figma', color: Colors.accent },
];

const STATS = [
  { value: '24', label: 'Posts' },
  { value: '318', label: 'Followers' },
  { value: '96', label: 'Following' },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  const handleSettings = () => {
    router.push('/settings');
  };

  const handleSaved = () => {
    router.push('/saved');
  };

  return (
    <View style={styles.root}>
      <ScrollView
        contentInsetAdjustmentBehavior="never"
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 28 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top cover banner */}
        <View style={[styles.banner, { height: 112 + insets.top }]}>
          <View style={styles.bannerVioletBlob} />
          <View style={styles.bannerTealBlob} />
          {/* Decorative lime wave segments */}
          <View style={styles.waveLeft} />
          <View style={styles.waveRight} />
        </View>

        <View style={styles.body}>
          {/* Overlapping Avatar */}
          <View style={styles.avatarRing}>
            <Avatar initials="AS" size={76} />
          </View>

          {/* Identity */}
          <View style={styles.identityBlock}>
            <Text style={styles.name}>Aisha Sharma</Text>
            <Text style={styles.bio}>
              @aisha.codes · Product designer who codes
            </Text>
          </View>

          {/* Skill tags */}
          <View style={styles.skillsRow}>
            {SKILLS.map((skill) => (
              <View key={skill.label} style={styles.skillChip}>
                <Text style={[styles.skillText, { color: skill.color }]}>
                  {skill.label}
                </Text>
              </View>
            ))}
          </View>

          {/* Stats row */}
          <View style={styles.statsRow}>
            {STATS.map((stat) => (
              <View key={stat.label} style={styles.statCard}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Settings & Saved buttons */}
          <View style={styles.actionsRow}>
            <Pressable
              style={({ pressed }) => [
                styles.actionButton,
                pressed && styles.actionButtonPressed,
              ]}
              onPress={handleSettings}
            >
              <Feather name="sliders" size={16} color={Colors.textPrimary} />
              <Text style={styles.actionButtonText}>Settings</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.actionButton,
                pressed && styles.actionButtonPressed,
              ]}
              onPress={handleSaved}
            >
              <Feather name="bookmark" size={16} color={Colors.textPrimary} />
              <Text style={styles.actionButtonText}>Saved</Text>
            </Pressable>
          </View>

          {/* Creator tools: Badges, Analytics, Portfolio */}
          <View style={styles.toolsRow}>
            <Pressable
              style={({ pressed }) => [
                styles.toolChip,
                pressed && styles.actionButtonPressed,
              ]}
              onPress={() => router.push('/badges')}
            >
              <Feather name="award" size={14} color="#FBC057" />
              <Text style={styles.toolChipText}>Badges</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.toolChip,
                pressed && styles.actionButtonPressed,
              ]}
              onPress={() => router.push('/analytics')}
            >
              <Feather name="bar-chart-2" size={14} color={Colors.accent} />
              <Text style={styles.toolChipText}>Analytics</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.toolChip,
                pressed && styles.actionButtonPressed,
              ]}
              onPress={() => router.push('/portfolio')}
            >
              <Feather name="file-text" size={14} color="#5EEAD4" />
              <Text style={styles.toolChipText}>Portfolio</Text>
            </Pressable>
          </View>

          {/* 3x2 Portfolio grid */}
          <ProfileGridTiles />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },

  // Top cover banner
  banner: {
    width: '100%',
    backgroundColor: '#1A153B',
    overflow: 'hidden',
    position: 'relative',
  },
  bannerVioletBlob: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 210,
    height: 190,
    borderRadius: 105,
    backgroundColor: '#36297D',
    opacity: 0.9,
  },
  bannerTealBlob: {
    position: 'absolute',
    bottom: -66,
    left: -18,
    width: 190,
    height: 140,
    borderRadius: 95,
    backgroundColor: '#113A3C',
  },
  waveLeft: {
    position: 'absolute',
    bottom: -48,
    left: 20,
    width: 190,
    height: 110,
    borderRadius: 95,
    borderTopWidth: 3.5,
    borderColor: Colors.accent,
    transform: [{ rotate: '-6deg' }],
  },
  waveRight: {
    position: 'absolute',
    bottom: 22,
    right: 10,
    width: 190,
    height: 110,
    borderRadius: 95,
    borderBottomWidth: 3.5,
    borderColor: Colors.accent,
    transform: [{ rotate: '-10deg' }],
  },

  // Main profile body
  body: {
    width: '100%',
    maxWidth: 468,
    alignSelf: 'center',
    paddingHorizontal: 18,
    gap: 16,
  },
  avatarRing: {
    marginTop: -42,
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  identityBlock: {
    gap: 4,
    marginTop: -2,
  },
  name: {
    color: Colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  bio: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    backgroundColor: '#161A26',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 6,
  },
  skillText: {
    fontSize: 13,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  statLabel: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionButtonPressed: {
    backgroundColor: Colors.surfacePressed,
  },
  actionButtonText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  toolsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  toolChip: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  toolChipText: {
    color: Colors.textSecondary,
    fontSize: 12.5,
    fontWeight: '600',
  },
});
