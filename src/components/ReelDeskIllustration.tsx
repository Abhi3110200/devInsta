import { StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/colors';

export function ReelDeskIllustration() {
  return (
    <View style={styles.scene} accessible={false}>
      {/* Laptop + desk accessories */}
      <View style={styles.deskGroup}>
        {/* Laptop screen */}
        <View style={styles.laptopScreen}>
          <View style={[styles.codeLine, styles.line1]} />
          <View style={[styles.codeLine, styles.line2]} />
          <View style={[styles.codeLine, styles.line3]} />
          <View style={[styles.codeLine, styles.line4]} />
          <View style={[styles.codeLine, styles.line5]} />
          <View style={[styles.codeLine, styles.line6]} />
        </View>

        {/* Laptop base */}
        <View style={styles.laptopBase} />

        {/* Potted plant on left */}
        <View style={styles.plantGroup}>
          <View style={styles.leafBack} />
          <View style={styles.leafTop} />
          <View style={styles.pot} />
        </View>

        {/* Coral coffee mug on right */}
        <View style={styles.mugGroup}>
          <View style={styles.mugBody} />
          <View style={styles.mugHandle} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  deskGroup: {
    width: 248,
    height: 158,
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
  },
  laptopScreen: {
    width: 196,
    height: 132,
    borderRadius: 14,
    backgroundColor: '#0D1018',
    paddingHorizontal: 18,
    paddingVertical: 16,
    gap: 11,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  codeLine: {
    height: 6,
    borderRadius: 3,
  },
  line1: {
    width: 48,
    backgroundColor: '#9580FF',
  },
  line2: {
    width: 82,
    marginLeft: 14,
    backgroundColor: '#5EEAD4',
  },
  line3: {
    width: 64,
    marginLeft: 14,
    backgroundColor: '#F3F4F6',
  },
  line4: {
    width: 92,
    marginLeft: 26,
    backgroundColor: Colors.accent,
  },
  line5: {
    width: 44,
    marginLeft: 14,
    backgroundColor: '#F86E87',
  },
  line6: {
    width: 30,
    backgroundColor: '#9580FF',
  },
  laptopBase: {
    width: 224,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3B455E',
    marginTop: 2,
  },

  // Potted plant
  plantGroup: {
    position: 'absolute',
    left: 2,
    bottom: 0,
    width: 46,
    height: 68,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  leafBack: {
    position: 'absolute',
    left: 0,
    bottom: 20,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#1B5A38',
  },
  leafTop: {
    position: 'absolute',
    right: 0,
    bottom: 36,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#257044',
  },
  pot: {
    width: 34,
    height: 24,
    borderRadius: 5,
    backgroundColor: '#B86E42',
  },

  // Coffee mug
  mugGroup: {
    position: 'absolute',
    right: 0,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mugBody: {
    width: 26,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#F86E87',
  },
  mugHandle: {
    width: 10,
    height: 14,
    borderTopRightRadius: 7,
    borderBottomRightRadius: 7,
    borderWidth: 3,
    borderLeftWidth: 0,
    borderColor: '#F86E87',
    marginLeft: -2,
  },
});
