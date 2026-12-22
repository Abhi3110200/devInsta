import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';

import { Colors } from '@/constants/colors';

export type ProjectTag = {
  label: string;
  color: string;
};

export type ProjectArtwork = 'dashboard' | 'graph';

type ProjectCardProps = {
  title: string;
  author: string;
  description: string;
  upvotes: number;
  upvoted: boolean;
  tags: ProjectTag[];
  artwork: ProjectArtwork;
  onToggleUpvote: () => void;
  onAuthorPress?: () => void;
};

function ProjectBanner({ artwork }: { artwork: ProjectArtwork }) {
  if (artwork === 'dashboard') {
    return (
      <View style={[styles.banner, styles.bannerDashboard]}>
        <View style={styles.bannerGlow} />
        <View style={styles.dashWindow}>
          <View style={styles.dashMetrics}>
            <View style={styles.dashMetricCard}>
              <View style={[styles.dashMuted, { width: '56%' }]} />
              <View
                style={[styles.dashPill, { backgroundColor: Colors.accent }]}
              />
            </View>
            <View style={styles.dashMetricCard}>
              <View style={[styles.dashMuted, { width: '62%' }]} />
              <View style={[styles.dashPill, { backgroundColor: '#5EEAD4' }]} />
            </View>
            <View style={styles.dashMetricCard}>
              <View style={[styles.dashMuted, { width: '52%' }]} />
              <View style={[styles.dashPill, { backgroundColor: '#9580FF' }]} />
            </View>
          </View>

          <View style={styles.dashCharts}>
            <View style={styles.dashBarBox}>
              {[24, 42, 32, 54, 44, 62].map((h, i) => (
                <View
                  key={i}
                  style={[
                    styles.dashBar,
                    {
                      height: h,
                      backgroundColor: i === 5 ? Colors.accent : '#8B7CF6',
                    },
                  ]}
                />
              ))}
            </View>
            <View style={styles.dashDonutBox}>
              <View style={styles.dashDonutTrack}>
                <View style={styles.dashDonutArc} />
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.banner, styles.bannerGraph]}>
      <View style={[styles.edge, styles.edgeTL]} />
      <View style={[styles.edge, styles.edgeTR]} />
      <View style={[styles.edge, styles.edgeBL]} />
      <View style={[styles.edge, styles.edgeBR]} />

      <View style={[styles.node, styles.nodeTL]} />
      <View style={[styles.node, styles.nodeTR]} />
      <View style={[styles.node, styles.nodeBL]} />
      <View style={[styles.node, styles.nodeBR]} />
      <View style={styles.nodeCenter} />
    </View>
  );
}

export function ProjectCard({
  title,
  author,
  description,
  upvotes,
  upvoted,
  tags,
  artwork,
  onToggleUpvote,
  onAuthorPress,
}: ProjectCardProps) {
  const popScale = useSharedValue(1);

  const popStyle = useAnimatedStyle(() => ({
    transform: [{ scale: popScale.value }],
  }));

  const handleUpvotePress = () => {
    popScale.value = withSequence(
      withSpring(1.22, { damping: 10, stiffness: 420 }),
      withSpring(1, { damping: 12, stiffness: 300 })
    );
    onToggleUpvote();
  };

  return (
    <View style={styles.card}>
      <ProjectBanner artwork={artwork} />

      <View style={styles.headerRow}>
        <Pressable style={styles.titleBlock} onPress={onAuthorPress}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.author}>by {author}</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.upvotePill,
            upvoted && styles.upvotePillActive,
            pressed && styles.pressed,
          ]}
          onPress={handleUpvotePress}
        >
          <Animated.View style={popStyle}>
            <Feather
              name="upload"
              size={14}
              color={upvoted ? Colors.accent : Colors.textPrimary}
            />
          </Animated.View>
          <Text
            style={[styles.upvoteText, upvoted && styles.upvoteTextActive]}
          >
            {upvotes}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.description}>{description}</Text>

      <View style={styles.tagsRow}>
        {tags.map((tag) => (
          <View key={tag.label} style={styles.tagChip}>
            <Text style={[styles.tagText, { color: tag.color }]}>
              {tag.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 22,
    padding: 14,
    gap: 12,
  },
  banner: {
    width: '100%',
    height: 158,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  bannerDashboard: {
    backgroundColor: '#191438',
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  bannerGlow: {
    position: 'absolute',
    top: -24,
    right: -24,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#2A235C',
    opacity: 0.75,
  },
  dashWindow: {
    flex: 1,
    backgroundColor: '#10131F',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    padding: 12,
    gap: 10,
  },
  dashMetrics: {
    flexDirection: 'row',
    gap: 8,
  },
  dashMetricCard: {
    flex: 1,
    backgroundColor: '#181C2A',
    borderRadius: 8,
    padding: 8,
    gap: 6,
  },
  dashMuted: {
    height: 3.5,
    borderRadius: 2,
    backgroundColor: '#3B425B',
  },
  dashPill: {
    height: 7,
    width: '82%',
    borderRadius: 3.5,
  },
  dashCharts: {
    flex: 1,
    flexDirection: 'row',
    gap: 10,
  },
  dashBarBox: {
    flex: 1.65,
    backgroundColor: '#161A28',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingBottom: 6,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 7,
  },
  dashBar: {
    flex: 1,
    borderRadius: 3.5,
  },
  dashDonutBox: {
    flex: 1,
    backgroundColor: '#161A28',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashDonutTrack: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 6,
    borderColor: '#262C40',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashDonutArc: {
    position: 'absolute',
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 6,
    borderTopColor: Colors.accent,
    borderRightColor: Colors.accent,
    borderBottomColor: Colors.accent,
    borderLeftColor: 'transparent',
    transform: [{ rotate: '25deg' }],
  },

  // Graph artwork banner
  bannerGraph: {
    backgroundColor: '#1E1838',
    alignItems: 'center',
    justifyContent: 'center',
  },
  edge: {
    position: 'absolute',
    height: 3.5,
    backgroundColor: '#5B4EA3',
  },
  edgeTL: {
    width: 110,
    top: 44,
    left: 64,
    transform: [{ rotate: '32deg' }],
  },
  edgeTR: {
    width: 105,
    top: 40,
    right: 54,
    transform: [{ rotate: '-36deg' }],
  },
  edgeBL: {
    width: 96,
    bottom: 24,
    left: 78,
    transform: [{ rotate: '-54deg' }],
  },
  edgeBR: {
    width: 105,
    bottom: 28,
    right: 56,
    transform: [{ rotate: '36deg' }],
  },
  nodeCenter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#9580FF',
  },
  node: {
    position: 'absolute',
  },
  nodeTL: {
    top: -12,
    left: 44,
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#5EEAD4',
  },
  nodeTR: {
    top: -12,
    right: 40,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F86E87',
  },
  nodeBL: {
    bottom: -14,
    left: 84,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.accent,
  },
  nodeBR: {
    bottom: -18,
    right: 46,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FBC057',
  },

  // Content
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleBlock: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  author: {
    color: Colors.textMuted,
    fontSize: 13,
  },
  upvotePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#1B1F2C',
    borderWidth: 1,
    borderColor: '#272D3E',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  upvotePillActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.statusSurface,
  },
  upvoteText: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '700',
  },
  upvoteTextActive: {
    color: Colors.accent,
  },
  description: {
    color: '#D1D5DB',
    fontSize: 13.5,
    lineHeight: 20,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    backgroundColor: '#181C28',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.84,
  },
});
