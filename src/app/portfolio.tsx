import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton } from '@/components/AppButton';
import { Avatar } from '@/components/Avatar';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

export default function PortfolioScreen() {
  const [showProjects, setShowProjects] = useState(true);
  const [showGithub, setShowGithub] = useState(true);
  const [showBadges, setShowBadges] = useState(false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/profile');
    }
  };

  const handleCopyLink = () => {
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    Alert.alert(
      'Portfolio PDF',
      'Your shareable developer portfolio PDF is ready to export.'
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Portfolio" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Live light-mode portfolio card preview */}
          <View style={styles.previewCard}>
            <View style={styles.previewHeader}>
              <Avatar initials="AS" size={44} />
              <View style={styles.previewIdentity}>
                <Text style={styles.previewName}>Aisha Sharma</Text>
                <Text style={styles.previewBio}>
                  Product designer who codes
                </Text>
              </View>
            </View>

            {showProjects ? (
              <View style={styles.previewSection}>
                <Text style={styles.previewSectionLabel}>PROJECTS</Text>
                <View style={styles.previewChips}>
                  <View style={styles.previewChip}>
                    <Text style={styles.previewChipText}>PulseBoard</Text>
                  </View>
                  <View style={styles.previewChip}>
                    <Text style={styles.previewChipText}>GraphNote</Text>
                  </View>
                </View>
              </View>
            ) : null}

            {showGithub ? (
              <View style={styles.previewSection}>
                <Text style={styles.previewSectionLabel}>GITHUB</Text>
                <Text style={styles.previewGithubText}>
                  412 contributions this year · 12 day streak
                </Text>
              </View>
            ) : null}

            {showBadges ? (
              <View style={styles.previewSection}>
                <Text style={styles.previewSectionLabel}>BADGES</Text>
                <View style={styles.previewChips}>
                  {['First post', 'Reel star', 'Helper', 'Reviewer'].map(
                    (badge) => (
                      <View key={badge} style={styles.previewChip}>
                        <Text style={styles.previewChipText}>{badge}</Text>
                      </View>
                    )
                  )}
                </View>
              </View>
            ) : null}
          </View>

          {/* Visibility toggles */}
          <View style={styles.togglesCard}>
            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>Projects</Text>
              <Switch
                value={showProjects}
                onValueChange={setShowProjects}
                trackColor={{ false: '#353B4F', true: '#78B91C' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#353B4F"
              />
            </View>

            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>GitHub activity</Text>
              <Switch
                value={showGithub}
                onValueChange={setShowGithub}
                trackColor={{ false: '#353B4F', true: '#78B91C' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#353B4F"
              />
            </View>

            <View style={styles.toggleRow}>
              <Text style={styles.toggleLabel}>Badges</Text>
              <Switch
                value={showBadges}
                onValueChange={setShowBadges}
                trackColor={{ false: '#353B4F', true: '#78B91C' }}
                thumbColor="#FFFFFF"
                ios_backgroundColor="#353B4F"
              />
            </View>
          </View>

          {/* Copy link & Download PDF */}
          <View style={styles.actionsRow}>
            <AppButton
              label={copied ? 'Copied!' : 'Copy link'}
              onPress={handleCopyLink}
              style={styles.actionBtn}
            />
            <AppButton
              label="Download PDF"
              variant="secondary"
              onPress={handleDownloadPdf}
              style={styles.actionBtn}
            />
          </View>

          <Text style={styles.footnote}>
            Anyone with the link can view this page. Turn off any section you do
            not want to share.
          </Text>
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

  // Light preview card
  previewCard: {
    backgroundColor: '#F3F5FA',
    borderRadius: 22,
    padding: 18,
    gap: 14,
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  previewIdentity: {
    gap: 2,
  },
  previewName: {
    color: '#0D0F14',
    fontSize: 16,
    fontWeight: '800',
  },
  previewBio: {
    color: '#525A6D',
    fontSize: 12.5,
  },
  previewSection: {
    gap: 7,
  },
  previewSectionLabel: {
    color: '#6B7280',
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  previewChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  previewChip: {
    backgroundColor: '#E4E8F2',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  previewChipText: {
    color: '#1F2433',
    fontSize: 12,
    fontWeight: '600',
  },
  previewGithubText: {
    color: '#1F2433',
    fontSize: 13,
    fontWeight: '500',
  },

  // Toggles card
  togglesCard: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  toggleLabel: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '500',
  },

  // Actions
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    height: 48,
  },
  footnote: {
    color: Colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 10,
  },
});
