import { useVideoPlayer, VideoView } from 'expo-video';
import { type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

import { Colors } from '@/constants/colors';

type VideoPreviewProps = {
  uri: string;
  style?: StyleProp<ViewStyle>;
};

export function VideoPreview({ uri, style }: VideoPreviewProps) {
  const player = useVideoPlayer(uri, (instance) => {
    instance.loop = true;
    instance.muted = false;
    instance.play();
  });

  return (
    <View style={[styles.container, style]}>
      <VideoView
        style={styles.video}
        player={player}
        contentFit="cover"
        nativeControls
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 248,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#0E111A',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  video: {
    width: '100%',
    height: '100%',
  },
});
