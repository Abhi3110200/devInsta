import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  type GridTileId,
  ProfileGridTiles,
} from '@/components/ProfileGridTiles';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type SavedTab = 'posts' | 'reels' | 'snippets';

const SAVED_TABS: { id: SavedTab; label: string }[] = [
  { id: 'posts', label: 'Posts' },
  { id: 'reels', label: 'Reels' },
  { id: 'snippets', label: 'Snippets' },
];

const TAB_TILES: Record<SavedTab, GridTileId[]> = {
  posts: ['dashboard', 'sparkline', 'graph', 'mobile'],
  reels: ['mobile', 'shapes'],
  snippets: ['code', 'dashboard'],
};

export default function SavedScreen() {
  const [activeTab, setActiveTab] = useState<SavedTab>('posts');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/profile');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Saved" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Posts / Reels / Snippets segmented bar */}
          <View style={styles.segmentedControl}>
            {SAVED_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <Pressable
                  key={tab.id}
                  style={[
                    styles.segmentButton,
                    isActive && styles.segmentButtonActive,
                  ]}
                  onPress={() => setActiveTab(tab.id)}
                >
                  <Text
                    style={[
                      styles.segmentLabel,
                      isActive && styles.segmentLabelActive,
                    ]}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* 2-column saved items grid */}
          <ProfileGridTiles
            columns={2}
            tileOrder={TAB_TILES[activeTab]}
            showReelBadges={activeTab === 'reels'}
          />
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
    gap: 18,
  },
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 4,
    gap: 4,
  },
  segmentButton: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentButtonActive: {
    backgroundColor: Colors.accent,
  },
  segmentLabel: {
    color: Colors.textMuted,
    fontSize: 13.5,
    fontWeight: '700',
  },
  segmentLabelActive: {
    color: Colors.accentText,
  },
});
