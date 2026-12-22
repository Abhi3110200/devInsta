import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/colors';

export type GridTileId =
  | 'dashboard'
  | 'graph'
  | 'mobile'
  | 'code'
  | 'shapes'
  | 'sparkline';

const TILE_CONFIG: Record<
  GridTileId,
  { isReel?: boolean; route: 'post-1' | 'post-2' | 'reels' }
> = {
  dashboard: { route: 'post-1' },
  graph: { route: 'post-1' },
  mobile: { isReel: true, route: 'reels' },
  code: { route: 'post-2' },
  shapes: { isReel: true, route: 'reels' },
  sparkline: { route: 'post-1' },
};

const DEFAULT_ORDER: GridTileId[] = [
  'dashboard',
  'graph',
  'mobile',
  'code',
  'shapes',
  'sparkline',
];

function ReelBadge() {
  return (
    <View style={styles.reelBadge}>
      <View style={styles.reelPlayTriangle} />
    </View>
  );
}

function TileVisual({ id }: { id: GridTileId }) {
  switch (id) {
    case 'dashboard':
      return (
        <View style={[styles.tileInner, styles.bgDashboard]}>
          <View style={styles.dashWindow}>
            <View style={styles.dashDots}>
              <View style={[styles.dashDot, { backgroundColor: '#F87171' }]} />
              <View style={[styles.dashDot, { backgroundColor: '#FACC15' }]} />
              <View style={[styles.dashDot, { backgroundColor: Colors.accent }]} />
            </View>
            <View style={styles.dashMetrics}>
              <View style={[styles.dashPill, { backgroundColor: Colors.accent }]} />
              <View style={[styles.dashPill, { backgroundColor: '#5EEAD4' }]} />
              <View style={[styles.dashPill, { backgroundColor: '#9580FF' }]} />
            </View>
            <View style={styles.dashCharts}>
              <View style={styles.dashBars}>
                {[12, 18, 14, 24, 28].map((h, i) => (
                  <View
                    key={i}
                    style={[
                      styles.dashBar,
                      {
                        height: h,
                        backgroundColor: i === 4 ? Colors.accent : '#8B7CF6',
                      },
                    ]}
                  />
                ))}
              </View>
              <View style={styles.dashDonut} />
            </View>
          </View>
        </View>
      );

    case 'graph':
      return (
        <View style={[styles.tileInner, styles.bgGraph]}>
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

    case 'mobile':
      return (
        <View style={[styles.tileInner, styles.bgMobile]}>
          <View style={styles.phoneFrame}>
            <View style={styles.phoneHero} />
            <View style={styles.phoneRow}>
              <View style={[styles.phoneDot, { backgroundColor: Colors.accent }]} />
              <View style={styles.phoneLine} />
            </View>
            <View style={styles.phoneRow}>
              <View style={[styles.phoneDot, { backgroundColor: '#5EEAD4' }]} />
              <View style={styles.phoneLine} />
            </View>
            <View style={styles.phoneRow}>
              <View style={[styles.phoneDot, { backgroundColor: '#F46D7A' }]} />
              <View style={styles.phoneLine} />
            </View>
          </View>
        </View>
      );

    case 'code':
      return (
        <View style={[styles.tileInner, styles.bgCode]}>
          <View style={styles.codeLinesWrap}>
            {[
              { w: '58%' as const, c: Colors.accent },
              { w: '82%' as const, c: '#8A93A6' },
              { w: '46%' as const, c: '#5EEAD4' },
              { w: '74%' as const, c: '#8A93A6' },
              { w: '38%' as const, c: '#F86E87' },
              { w: '70%' as const, c: Colors.accent },
            ].map((line, idx) => (
              <View key={idx} style={styles.codeRow}>
                <View style={styles.codeBullet} />
                <View
                  style={[
                    styles.codeBar,
                    { width: line.w, backgroundColor: line.c },
                  ]}
                />
              </View>
            ))}
          </View>
        </View>
      );

    case 'shapes':
      return (
        <View style={[styles.tileInner, styles.bgShapes]}>
          <View style={styles.shapeCircle} />
          <View style={styles.shapeSquare} />
          <View style={styles.shapeZigLeft} />
          <View style={styles.shapeZigRight} />
        </View>
      );

    case 'sparkline':
      return (
        <View style={[styles.tileInner, styles.bgSpark]}>
          <View style={[styles.sparkSeg, styles.spark1]} />
          <View style={[styles.sparkSeg, styles.spark2]} />
          <View style={[styles.sparkSeg, styles.spark3]} />
          <View style={styles.sparkDot} />
          <View style={styles.sparkBase} />
        </View>
      );
  }
}

type ProfileGridTilesProps = {
  tileOrder?: GridTileId[];
  showReelBadges?: boolean;
  columns?: 2 | 3;
};

export function ProfileGridTiles({
  tileOrder = DEFAULT_ORDER,
  showReelBadges = true,
  columns = 3,
}: ProfileGridTilesProps) {
  const handlePress = (route: 'post-1' | 'post-2' | 'reels') => {
    if (route === 'reels') {
      router.navigate('/reels');
      return;
    }
    router.push({ pathname: '/post/[id]', params: { id: route } });
  };

  return (
    <View style={[styles.grid, columns === 2 && styles.gridTwoCol]}>
      {tileOrder.map((tileId, index) => {
        const config = TILE_CONFIG[tileId];
        return (
          <Pressable
            key={`${tileId}-${index}`}
            onPress={() => handlePress(config.route)}
            style={({ pressed }) => [
              styles.tileCell,
              columns === 2 && styles.tileCellTwoCol,
              pressed && styles.pressed,
            ]}
          >
            <TileVisual id={tileId} />
            {showReelBadges && config.isReel ? <ReelBadge /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridTwoCol: {
    gap: 12,
  },
  tileCell: {
    width: '31.2%',
    aspectRatio: 1,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  tileCellTwoCol: {
    width: '48.2%',
    borderRadius: 20,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
  tileInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reelBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 18,
    height: 16,
    borderRadius: 4,
    borderWidth: 1.4,
    borderColor: 'rgba(255,255,255,0.85)',
    backgroundColor: 'rgba(10, 12, 18, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reelPlayTriangle: {
    width: 0,
    height: 0,
    borderTopWidth: 3,
    borderBottomWidth: 3,
    borderLeftWidth: 5,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: Colors.textPrimary,
    marginLeft: 1,
  },

  // Tile 1: Dashboard
  bgDashboard: {
    backgroundColor: '#191438',
    padding: 8,
  },
  dashWindow: {
    width: '100%',
    height: '100%',
    backgroundColor: '#10131F',
    borderRadius: 10,
    padding: 6,
    gap: 5,
  },
  dashDots: {
    flexDirection: 'row',
    gap: 3,
  },
  dashDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  dashMetrics: {
    flexDirection: 'row',
    gap: 4,
  },
  dashPill: {
    flex: 1,
    height: 5,
    borderRadius: 2.5,
  },
  dashCharts: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
  },
  dashBars: {
    flex: 1.5,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 3,
  },
  dashBar: {
    flex: 1,
    borderRadius: 2,
  },
  dashDonut: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3.5,
    borderColor: Colors.accent,
    borderLeftColor: '#262C40',
    marginBottom: 2,
  },

  // Tile 2: Node graph
  bgGraph: {
    backgroundColor: '#1D1736',
  },
  edge: {
    position: 'absolute',
    height: 2,
    backgroundColor: '#4E4486',
  },
  edgeTL: {
    width: 34,
    top: '36%',
    left: '26%',
    transform: [{ rotate: '38deg' }],
  },
  edgeTR: {
    width: 34,
    top: '34%',
    right: '24%',
    transform: [{ rotate: '-40deg' }],
  },
  edgeBL: {
    width: 32,
    bottom: '33%',
    left: '28%',
    transform: [{ rotate: '-58deg' }],
  },
  edgeBR: {
    width: 34,
    bottom: '34%',
    right: '24%',
    transform: [{ rotate: '40deg' }],
  },
  nodeCenter: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#9580FF',
  },
  node: {
    position: 'absolute',
  },
  nodeTL: {
    top: 18,
    left: 16,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#5EEAD4',
  },
  nodeTR: {
    top: 16,
    right: 16,
    width: 15,
    height: 15,
    borderRadius: 7.5,
    backgroundColor: '#F86E87',
  },
  nodeBL: {
    bottom: 16,
    left: 24,
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: Colors.accent,
  },
  nodeBR: {
    bottom: 16,
    right: 16,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FBC057',
  },

  // Tile 3: Mobile preview
  bgMobile: {
    backgroundColor: '#102824',
  },
  phoneFrame: {
    width: 52,
    height: 82,
    borderRadius: 11,
    backgroundColor: '#10131C',
    padding: 6,
    gap: 5,
    marginTop: 8,
  },
  phoneHero: {
    height: 20,
    borderRadius: 5,
    backgroundColor: '#8F7BFF',
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  phoneDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  phoneLine: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#3B425B',
  },

  // Tile 4: Code lines
  bgCode: {
    backgroundColor: '#131722',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  codeLinesWrap: {
    width: '100%',
    gap: 8,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  codeBullet: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#4B5563',
  },
  codeBar: {
    height: 4.5,
    borderRadius: 2.5,
  },

  // Tile 5: Shapes
  bgShapes: {
    backgroundColor: '#2A1822',
  },
  shapeCircle: {
    position: 'absolute',
    top: 16,
    left: 14,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F86E87',
  },
  shapeSquare: {
    position: 'absolute',
    bottom: 18,
    right: 16,
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FBC057',
  },
  shapeZigLeft: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    width: 34,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textPrimary,
    transform: [{ rotate: '-44deg' }],
  },
  shapeZigRight: {
    position: 'absolute',
    bottom: 28,
    left: 40,
    width: 22,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.textPrimary,
    transform: [{ rotate: '48deg' }],
  },

  // Tile 6: Sparkline
  bgSpark: {
    backgroundColor: '#0E2326',
  },
  sparkSeg: {
    position: 'absolute',
    height: 2.8,
    borderRadius: 1.5,
    backgroundColor: '#5EEAD4',
  },
  spark1: {
    width: 30,
    left: 12,
    bottom: 30,
    transform: [{ rotate: '-32deg' }],
  },
  spark2: {
    width: 22,
    left: 36,
    bottom: 34,
    transform: [{ rotate: '22deg' }],
  },
  spark3: {
    width: 44,
    left: 50,
    bottom: 52,
    transform: [{ rotate: '-44deg' }],
  },
  sparkDot: {
    position: 'absolute',
    top: 22,
    right: 14,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: Colors.accent,
  },
  sparkBase: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    height: 1.5,
    backgroundColor: '#1E464D',
  },
});
