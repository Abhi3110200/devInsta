import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { HeartIcon, ShareIcon } from '@/components/NavIcons';
import { SwipeCardReelVisual } from '@/components/SwipeCardReelVisual';
import { Colors } from '@/constants/colors';

type ReelItem = {
  id: string;
  author: string;
  initials: string;
  avatarColor: string;
  caption: string;
  hashtag: string;
  likes: number;
  shares: number;
  progress: number;
  accentColor: string;
  secondaryCardColor: string;
  postId: string;
};

const REELS_DATA: ReelItem[] = [
  {
    id: 'reel-1',
    author: 'meera.ui',
    initials: 'MI',
    avatarColor: '#F46D7A',
    caption: 'Building a swipe card in 40 seconds.',
    hashtag: '#animation',
    likes: 512,
    shares: 38,
    progress: 0.46,
    accentColor: Colors.accent,
    secondaryCardColor: '#8E7BFF',
    postId: 'post-1',
  },
  {
    id: 'reel-2',
    author: 'kabir.ml',
    initials: 'KB',
    avatarColor: '#9580FF',
    caption: 'Spring physics micro-interactions in React Native.',
    hashtag: '#reanimated',
    likes: 384,
    shares: 27,
    progress: 0.68,
    accentColor: '#5EEAD4',
    secondaryCardColor: '#7C6BF0',
    postId: 'post-2',
  },
];

function SoundIcon({ muted, color }: { muted: boolean; color: string }) {
  return (
    <Feather
      name={muted ? 'volume-x' : 'volume-2'}
      size={19}
      color={color}
    />
  );
}

export default function ReelsScreen() {
  const { height: windowHeight } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [likedReels, setLikedReels] = useState<Record<string, boolean>>({});
  const [muted, setMuted] = useState(false);

  const handleToggleLike = (reelId: string) => {
    setLikedReels((prev) => ({
      ...prev,
      [reelId]: !prev[reelId],
    }));
  };

  return (
    <View style={styles.root}>
      <FlatList
        data={REELS_DATA}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        renderItem={({ item }) => {
          const isLiked = Boolean(likedReels[item.id]);
          const likeCount = item.likes + (isLiked ? 1 : 0);

          return (
            <View style={[styles.reelPage, { height: windowHeight }]}>
              {/* Decorative dark ambient blobs */}
              <View style={styles.topGlow} />
              <View style={styles.bottomGlow} />

              {/* Center animated card visual */}
              <View style={styles.centerStage}>
                <SwipeCardReelVisual
                  accentColor={item.accentColor}
                  secondaryCardColor={item.secondaryCardColor}
                />
              </View>

              {/* Right floating action buttons */}
              <View
                style={[
                  styles.rightActions,
                  { bottom: insets.bottom + 46 },
                ]}
              >
                <Pressable
                  style={styles.actionGroup}
                  onPress={() => handleToggleLike(item.id)}
                >
                  <View
                    style={[
                      styles.actionCircle,
                      isLiked && styles.actionCircleActive,
                    ]}
                  >
                    <HeartIcon
                      color={isLiked ? Colors.accent : Colors.textPrimary}
                      size={20}
                      filled={isLiked}
                    />
                  </View>
                  <Text
                    style={[
                      styles.actionCount,
                      isLiked && styles.actionCountActive,
                    ]}
                  >
                    {likeCount}
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.actionGroup}
                  onPress={() =>
                    router.push({
                      pathname: '/share/[id]',
                      params: { id: item.postId },
                    })
                  }
                >
                  <View style={styles.actionCircle}>
                    <ShareIcon color={Colors.textPrimary} size={18} />
                  </View>
                  <Text style={styles.actionCount}>{item.shares}</Text>
                </Pressable>

                <Pressable
                  style={styles.actionGroup}
                  onPress={() => setMuted((prev) => !prev)}
                >
                  <View style={styles.actionCircle}>
                    <SoundIcon
                      muted={muted}
                      color={muted ? Colors.textMuted : Colors.textPrimary}
                    />
                  </View>
                  <Text style={styles.actionCount}>
                    {muted ? 'Muted' : 'Sound'}
                  </Text>
                </Pressable>
              </View>

              {/* Bottom caption + playback progress bar */}
              <View
                style={[
                  styles.bottomOverlay,
                  { bottom: insets.bottom + 14 },
                ]}
              >
                <View style={styles.authorRow}>
                  <Avatar
                    initials={item.initials}
                    backgroundColor={item.avatarColor}
                    size={38}
                  />
                  <Text style={styles.authorHandle}>{item.author}</Text>
                </View>

                <Text style={styles.caption}>{item.caption}</Text>
                <Text style={styles.hashtag}>{item.hashtag}</Text>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${Math.round(item.progress * 100)}%` },
                    ]}
                  />
                </View>
              </View>
            </View>
          );
        }}
      />

      {/* Pinned Top Header Overlay */}
      <View style={[styles.topBar, { paddingTop: insets.top + 10 }]}>
        <Text style={styles.headerTitle}>Reels</Text>
        <Pressable
          style={({ pressed }) => [
            styles.newButton,
            pressed && styles.newButtonPressed,
          ]}
          onPress={() => router.push('/new-reel')}
        >
          <Text style={styles.newButtonText}>+ New</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#120F24',
  },
  reelPage: {
    width: '100%',
    backgroundColor: '#120F24',
    overflow: 'hidden',
    position: 'relative',
  },
  topGlow: {
    position: 'absolute',
    top: -60,
    right: -80,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: '#251D56',
    opacity: 0.78,
  },
  bottomGlow: {
    position: 'absolute',
    bottom: -40,
    left: -100,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: '#0F2E2F',
    opacity: 0.85,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  newButton: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
  },
  newButtonPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.97 }],
  },
  newButtonText: {
    color: Colors.accentText,
    fontSize: 14,
    fontWeight: '700',
  },
  centerStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 96,
  },
  rightActions: {
    position: 'absolute',
    right: 16,
    alignItems: 'center',
    gap: 16,
  },
  actionGroup: {
    alignItems: 'center',
    gap: 6,
  },
  actionCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(18, 20, 32, 0.78)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCircleActive: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(27, 34, 22, 0.9)',
  },
  actionCount: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontWeight: '600',
  },
  actionCountActive: {
    color: Colors.accent,
  },

  // Sound geometric icon
  soundIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  speakerBody: {
    width: 5,
    height: 7,
    borderTopLeftRadius: 1.5,
    borderBottomLeftRadius: 1.5,
  },
  speakerCone: {
    width: 0,
    height: 0,
    borderTopWidth: 6.5,
    borderBottomWidth: 6.5,
    borderRightWidth: 6.5,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: -2.5,
  },
  soundWave: {
    width: 6,
    height: 11,
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
    borderTopWidth: 1.6,
    borderRightWidth: 1.6,
    borderBottomWidth: 1.6,
    marginLeft: 2,
  },
  muteCrossWrap: {
    width: 7,
    height: 7,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
  },
  muteLine1: {
    position: 'absolute',
    width: 7,
    height: 1.5,
    transform: [{ rotate: '45deg' }],
  },
  muteLine2: {
    position: 'absolute',
    width: 7,
    height: 1.5,
    transform: [{ rotate: '-45deg' }],
  },

  // Bottom overlay
  bottomOverlay: {
    position: 'absolute',
    left: 20,
    right: 20,
    gap: 8,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 2,
  },
  authorHandle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  caption: {
    color: Colors.textPrimary,
    fontSize: 14,
    lineHeight: 20,
    paddingRight: 64,
  },
  hashtag: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
  progressTrack: {
    height: 3,
    width: '100%',
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
    overflow: 'hidden',
    marginTop: 6,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
});
