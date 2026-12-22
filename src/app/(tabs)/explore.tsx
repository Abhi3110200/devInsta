import { Feather, Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import {
  type GridTileId,
  ProfileGridTiles,
} from '@/components/ProfileGridTiles';
import { Colors } from '@/constants/colors';

const CATEGORIES = [
  { id: 'projects', label: 'Projects', color: '#5EEAD4' },
  { id: 'challenges', label: 'Challenges', color: '#FBC057' },
  { id: 'jobs', label: 'Jobs', color: '#F86E87' },
] as const;

const TAGS = [
  { label: '#flutter', color: '#5EEAD4' },
  { label: '#react', color: Colors.accent },
  { label: '#uidesign', color: '#F86E87' },
  { label: '#rust', color: '#FBC057' },
  { label: '#ai', color: '#9580FF' },
];

type DeveloperSuggestion = {
  id: string;
  handle: string;
  initials: string;
  avatarColor: string;
  bio: string;
  tags: string[];
};

const DEVELOPERS: DeveloperSuggestion[] = [
  {
    id: 'dev-rohan',
    handle: 'rohan.dev',
    initials: 'RK',
    avatarColor: '#5EEAD4',
    bio: 'JavaScript and Node',
    tags: ['#react', '#rust'],
  },
  {
    id: 'dev-meera',
    handle: 'meera.ui',
    initials: 'MI',
    avatarColor: '#F46D7A',
    bio: 'Motion and UI',
    tags: ['#uidesign', '#flutter'],
  },
  {
    id: 'dev-kabir',
    handle: 'kabir.ml',
    initials: 'KB',
    avatarColor: '#9580FF',
    bio: 'Machine learning',
    tags: ['#ai', '#rust'],
  },
];

const TRENDING_ORDER: GridTileId[] = [
  'code',
  'shapes',
  'graph',
  'sparkline',
  'dashboard',
  'mobile',
];

function SearchLensIcon({ color }: { color: string }) {
  return <Feather name="search" size={17} color={color} />;
}

export default function ExploreScreen() {
  const [query, setQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [following, setFollowing] = useState<Record<string, boolean>>({});

  const normalizedQuery = query.trim().toLowerCase();

  const filteredDevelopers = DEVELOPERS.filter((dev) => {
    const matchesTag = !selectedTag || dev.tags.includes(selectedTag);
    const matchesQuery =
      !normalizedQuery ||
      dev.handle.toLowerCase().includes(normalizedQuery) ||
      dev.bio.toLowerCase().includes(normalizedQuery) ||
      dev.tags.some((t) => t.toLowerCase().includes(normalizedQuery));
    return matchesTag && matchesQuery;
  });

  const handleToggleFollow = (devId: string) => {
    setFollowing((prev) => ({
      ...prev,
      [devId]: !prev[devId],
    }));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Explore</Text>

          {/* Search bar */}
          <View
            style={[
              styles.searchBar,
              isSearchFocused && styles.searchBarFocused,
            ]}
          >
            <SearchLensIcon color={Colors.textMuted} />
            <TextInput
              style={styles.searchInput}
              value={query}
              onChangeText={setQuery}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder="Search people, tags, code"
              placeholderTextColor={Colors.placeholder}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
            />
            {query.length > 0 ? (
              <Pressable onPress={() => setQuery('')} hitSlop={8}>
                <Feather name="x" size={17} color={Colors.textMuted} />
              </Pressable>
            ) : null}
          </View>

          {/* Category cards: Projects, Challenges, Jobs */}
          <View style={styles.categoriesRow}>
            {CATEGORIES.map((category) => (
              <Pressable
                key={category.id}
                style={({ pressed }) => [
                  styles.categoryCard,
                  pressed && styles.categoryCardPressed,
                ]}
                onPress={() => {
                  if (category.id === 'projects') {
                    router.push('/projects');
                    return;
                  }
                  if (category.id === 'challenges') {
                    router.push('/challenges');
                    return;
                  }
                  router.push('/jobs');
                }}
              >
                {category.id === 'projects' ? (
                  <Feather name="box" size={22} color={category.color} />
                ) : category.id === 'challenges' ? (
                  <Ionicons
                    name="trophy-outline"
                    size={22}
                    color={category.color}
                  />
                ) : (
                  <Feather name="briefcase" size={21} color={category.color} />
                )}
                <Text style={styles.categoryLabel}>{category.label}</Text>
              </Pressable>
            ))}
          </View>

          {/* Tag pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tagsRow}
          >
            {TAGS.map((tag) => {
              const isActive = selectedTag === tag.label;
              return (
                <Pressable
                  key={tag.label}
                  onPress={() =>
                    setSelectedTag((prev) =>
                      prev === tag.label ? null : tag.label
                    )
                  }
                  style={({ pressed }) => [
                    styles.tagChip,
                    isActive && { borderColor: tag.color },
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={[styles.tagText, { color: tag.color }]}>
                    {tag.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Developers to follow */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Developers to follow</Text>

            <View style={styles.developersList}>
              {filteredDevelopers.length > 0 ? (
                filteredDevelopers.map((dev) => {
                  const isFollowing = Boolean(following[dev.id]);
                  return (
                    <View key={dev.id} style={styles.devRow}>
                      <Pressable
                        style={({ pressed }) => [
                          styles.devLeft,
                          pressed && styles.pressed,
                        ]}
                        onPress={() =>
                          router.push({
                            pathname: '/user/[handle]',
                            params: { handle: dev.handle },
                          })
                        }
                      >
                        <Avatar
                          initials={dev.initials}
                          backgroundColor={dev.avatarColor}
                          size={44}
                        />
                        <View style={styles.devInfo}>
                          <Text style={styles.devHandle}>{dev.handle}</Text>
                          <Text style={styles.devBio}>{dev.bio}</Text>
                        </View>
                      </Pressable>

                      <Pressable
                        style={({ pressed }) => [
                          styles.followButton,
                          isFollowing && styles.followingButton,
                          pressed && styles.pressed,
                        ]}
                        onPress={() => handleToggleFollow(dev.id)}
                      >
                        <Text
                          style={[
                            styles.followText,
                            isFollowing && styles.followingText,
                          ]}
                        >
                          {isFollowing ? 'Following' : 'Follow'}
                        </Text>
                      </Pressable>
                    </View>
                  );
                })
              ) : (
                <Text style={styles.emptyText}>
                  No developers match &quot;{query.trim() || selectedTag}&quot;.
                </Text>
              )}
            </View>
          </View>

          {/* Trending today */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Trending today</Text>
            <ProfileGridTiles
              tileOrder={TRENDING_ORDER}
              showReelBadges={false}
            />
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
    paddingTop: 10,
    paddingBottom: 36,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 18,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.6,
  },

  // Search bar
  searchBar: {
    height: 50,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchBarFocused: {
    borderColor: Colors.accent,
  },
  lensWrap: {
    width: 17,
    height: 17,
    position: 'relative',
  },
  lensCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1.7,
  },
  lensHandle: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 6,
    height: 1.8,
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: Colors.textPrimary,
    fontSize: 15,
  },
  clearText: {
    color: Colors.textMuted,
    fontSize: 20,
    lineHeight: 22,
  },

  // Category cards
  categoriesRow: {
    flexDirection: 'row',
    gap: 10,
  },
  categoryCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  categoryCardPressed: {
    backgroundColor: Colors.surfacePressed,
  },
  categoryLabel: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },

  // Tags
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  tagChip: {
    backgroundColor: '#161A26',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
  },

  // Sections
  section: {
    gap: 14,
  },
  sectionTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  developersList: {
    gap: 14,
  },
  devRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  devLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  devInfo: {
    flex: 1,
    gap: 2,
  },
  devHandle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  devBio: {
    color: Colors.textMuted,
    fontSize: 13,
  },
  followButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 999,
  },
  followingButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  followText: {
    color: Colors.accentText,
    fontSize: 13,
    fontWeight: '700',
  },
  followingText: {
    color: Colors.textPrimary,
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: 14,
    paddingVertical: 8,
  },
  pressed: {
    opacity: 0.82,
  },
});
