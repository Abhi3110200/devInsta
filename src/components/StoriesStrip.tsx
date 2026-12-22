import { Feather } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { Colors } from '@/constants/colors';

export type StoryItem = {
  id: string;
  label: string;
  handle: string;
  initials: string;
  avatarColor: string;
};

type StoriesStripProps = {
  stories: StoryItem[];
  viewedIds?: Record<string, boolean>;
  onAddStory: () => void;
  onSelectStory: (story: StoryItem) => void;
};

export function StoriesStrip({
  stories,
  viewedIds = {},
  onAddStory,
  onSelectStory,
}: StoriesStripProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {/* Your story tile */}
      <Pressable
        style={({ pressed }) => [styles.item, pressed && styles.pressed]}
        onPress={onAddStory}
      >
        <View style={styles.addRing}>
          <Feather name="plus" size={22} color={Colors.accent} />
        </View>
        <Text style={styles.label} numberOfLines={1}>
          Your story
        </Text>
      </Pressable>

      {/* Developer stories */}
      {stories.map((story) => {
        const isViewed = Boolean(viewedIds[story.id]);
        return (
          <Pressable
            key={story.id}
            style={({ pressed }) => [styles.item, pressed && styles.pressed]}
            onPress={() => onSelectStory(story)}
          >
            <View
              style={[styles.storyRing, isViewed && styles.storyRingViewed]}
            >
              <Avatar
                initials={story.initials}
                backgroundColor={story.avatarColor}
                size={52}
              />
            </View>
            <Text style={styles.label} numberOfLines={1}>
              {story.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 2,
    paddingBottom: 6,
    gap: 14,
  },
  item: {
    width: 64,
    alignItems: 'center',
    gap: 6,
  },
  addRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#3A4259',
    backgroundColor: '#11141C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPlus: {
    color: Colors.accent,
    fontSize: 22,
    fontWeight: '400',
    lineHeight: 24,
  },
  storyRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyRingViewed: {
    borderColor: Colors.border,
  },
  label: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.8,
  },
});
