import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  HomeTabIcon,
  PlusTabIcon,
  ProfileTabIcon,
  ReelsTabIcon,
} from '@/components/NavIcons';
import { Colors } from '@/constants/colors';

export type MainTab = 'feed' | 'reels' | 'create' | 'profile';

type FloatingTabBarProps = {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
};

const TABS: { id: MainTab; label: string }[] = [
  { id: 'feed', label: 'Feed' },
  { id: 'reels', label: 'Reels' },
  { id: 'create', label: 'Create' },
  { id: 'profile', label: 'Profile' },
];

function renderTabIcon(tab: MainTab, color: string) {
  switch (tab) {
    case 'feed':
      return <HomeTabIcon color={color} />;
    case 'reels':
      return <ReelsTabIcon color={color} />;
    case 'create':
      return <PlusTabIcon color={color} />;
    case 'profile':
      return <ProfileTabIcon color={color} />;
  }
}

export function FloatingTabBar({
  activeTab,
  onSelectTab,
}: FloatingTabBarProps) {
  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <View style={styles.dock}>
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          const iconColor = isActive ? Colors.accentText : Colors.textMuted;

          return (
            <Pressable
              key={tab.id}
              onPress={() => onSelectTab(tab.id)}
              style={({ pressed }) => [
                styles.tabItem,
                isActive && styles.tabItemActive,
                pressed && styles.tabPressed,
              ]}
            >
              {renderTabIcon(tab.id, iconColor)}
              {isActive ? (
                <Text style={styles.activeLabel}>{tab.label}</Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 20,
    alignItems: 'center',
  },
  dock: {
    width: '100%',
    maxWidth: 420,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161A24',
    borderWidth: 1,
    borderColor: '#252B3B',
    borderRadius: 999,
    padding: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 14,
  },
  tabItem: {
    flex: 1,
    height: 44,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  tabItemActive: {
    flex: 1.45,
    backgroundColor: Colors.accent,
    paddingHorizontal: 14,
  },
  tabPressed: {
    opacity: 0.86,
  },
  activeLabel: {
    color: Colors.accentText,
    fontSize: 14,
    fontWeight: '700',
  },
});
