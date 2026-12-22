import { Feather, Ionicons } from '@expo/vector-icons';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  CameraView,
  type CameraType,
  useCameraPermissions,
  useMicrophonePermissions,
} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AiCreatorSheet } from '@/components/AiCreatorSheet';
import { AppButton } from '@/components/AppButton';
import { ReelDeskIllustration } from '@/components/ReelDeskIllustration';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { VideoPreview } from '@/components/VideoPreview';
import { Colors } from '@/constants/colors';
import type { AiReelScript } from '@/services/devAi';

type ActiveTool = 'trim' | 'cover' | 'caption' | null;

const MAX_REEL_SECONDS = 60;

export default function NewReelScreen() {
  const cameraRef = useRef<CameraView>(null);
  const aiSheetRef = useRef<BottomSheetModal>(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();

  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedSeconds, setRecordedSeconds] = useState(0);
  const [cameraFacing, setCameraFacing] = useState<CameraType>('front');
  const [activeTool, setActiveTool] = useState<ActiveTool>(null);
  const [caption, setCaption] = useState('');
  const [aiScript, setAiScript] = useState<AiReelScript | null>(null);

  const hasCameraAccess = Boolean(cameraPermission?.granted);

  useEffect(() => {
    if (!isRecording) return;

    const interval = setInterval(() => {
      setRecordedSeconds((prev) => {
        if (prev >= MAX_REEL_SECONDS) {
          cameraRef.current?.stopRecording();
          return MAX_REEL_SECONDS;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording]);

  const handleBack = () => {
    if (isRecording) {
      cameraRef.current?.stopRecording();
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate('/reels');
    }
  };

  const ensureRecordingPermissions = async (): Promise<boolean> => {
    let camGranted = cameraPermission?.granted ?? false;
    if (!camGranted) {
      const res = await requestCameraPermission();
      camGranted = res.granted;
    }

    let micGranted = micPermission?.granted ?? false;
    if (!micGranted) {
      const res = await requestMicPermission();
      micGranted = res.granted;
    }

    if (!camGranted) {
      Alert.alert(
        'Camera access needed',
        'Enable camera access in Settings to record a reel.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]
      );
      return false;
    }

    return true;
  };

  const handleUploadVideo = async () => {
    if (isRecording) {
      cameraRef.current?.stopRecording();
      setIsRecording(false);
    }

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        'Media access needed',
        'Allow video library access in Settings to upload a reel.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsMultipleSelection: false,
      videoMaxDuration: MAX_REEL_SECONDS,
    });

    if (result.canceled || !result.assets?.[0]) return;

    const asset = result.assets[0];
    setVideoUri(asset.uri);
    if (asset.duration) {
      setRecordedSeconds(
        Math.min(MAX_REEL_SECONDS, Math.max(1, Math.round(asset.duration / 1000)))
      );
    }
  };

  const handleToggleRecord = async () => {
    if (isRecording) {
      cameraRef.current?.stopRecording();
      setIsRecording(false);
      return;
    }

    if (videoUri) {
      setVideoUri(null);
      setRecordedSeconds(0);
      return;
    }

    const allowed = await ensureRecordingPermissions();
    if (!allowed) return;

    if (!cameraRef.current || !isCameraReady) {
      return;
    }

    try {
      setRecordedSeconds(0);
      setIsRecording(true);
      const recording = await cameraRef.current.recordAsync({
        maxDuration: MAX_REEL_SECONDS,
      });

      if (recording?.uri) {
        setVideoUri(recording.uri);
      }
    } catch {
      Alert.alert('Recording error', 'Could not record video on this device.');
    } finally {
      setIsRecording(false);
    }
  };

  const handleFlipCamera = () => {
    if (isRecording) return;
    setCameraFacing((prev) => (prev === 'front' ? 'back' : 'front'));
  };

  const handleRetake = () => {
    setVideoUri(null);
    setRecordedSeconds(0);
  };

  const handlePublish = () => {
    if (isRecording) {
      cameraRef.current?.stopRecording();
      setIsRecording(false);
    }

    if (!videoUri) {
      Alert.alert(
        'Record or upload first',
        'Record a clip with the camera or upload a video before publishing.'
      );
      return;
    }

    Alert.alert(
      'Reel published',
      caption.trim() || 'Your reel is live in the Reels feed!',
      [
        {
          text: 'View Reels',
          onPress: () => router.navigate('/reels'),
        },
      ]
    );
  };

  const statusText = isRecording
    ? `REC · 0:${recordedSeconds.toString().padStart(2, '0')} / 60 s`
    : videoUri
      ? `Clip ready · ${Math.max(1, recordedSeconds)} s`
      : `Ready · max ${MAX_REEL_SECONDS} s`;

  const progressRatio = Math.max(
    0.04,
    Math.min(1, recordedSeconds / MAX_REEL_SECONDS)
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="New reel" onBack={handleBack} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          {/* Tall live camera / video preview card */}
          <View style={styles.viewfinder}>
            {videoUri ? (
              <VideoPreview
                key={videoUri}
                uri={videoUri}
                style={styles.videoPreviewFill}
              />
            ) : hasCameraAccess ? (
              <CameraView
                ref={cameraRef}
                style={styles.camera}
                mode="video"
                facing={cameraFacing}
                mute={!micPermission?.granted}
                onCameraReady={() => setIsCameraReady(true)}
              />
            ) : (
              <>
                <View style={styles.ambientGlow} />
                <View style={styles.deskSurface} />
                <View style={styles.illustrationLayer}>
                  <ReelDeskIllustration />
                </View>
                <View style={styles.permissionOverlay}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.enableCameraPill,
                      pressed && styles.pressed,
                    ]}
                    onPress={ensureRecordingPermissions}
                  >
                    <Text style={styles.enableCameraText}>Enable camera</Text>
                  </Pressable>
                </View>
              </>
            )}

            {/* Status pill */}
            <View style={styles.statusPill}>
              {isRecording ? <View style={styles.recDot} /> : null}
              <Text style={styles.statusPillText}>{statusText}</Text>
            </View>

            {/* Retake button when a clip is ready */}
            {videoUri ? (
              <Pressable
                style={({ pressed }) => [
                  styles.retakePill,
                  pressed && styles.pressed,
                ]}
                onPress={handleRetake}
              >
                <Text style={styles.retakePillText}>Retake</Text>
              </Pressable>
            ) : null}

            {/* Live AI Teleprompter overlay while recording */}
            {aiScript ? (
              <View style={styles.teleprompterCard}>
                <View style={styles.teleprompterHeader}>
                  <View style={styles.teleprompterTitleRow}>
                    <Ionicons name="sparkles" size={12} color="#B4A6FF" />
                    <Text style={styles.teleprompterLabel}>
                      AI TELEPROMPTER
                    </Text>
                  </View>
                  <Pressable onPress={() => setAiScript(null)} hitSlop={8}>
                    <Feather name="x" size={14} color={Colors.textMuted} />
                  </Pressable>
                </View>
                <Text style={styles.teleprompterText} numberOfLines={3}>
                  {aiScript.hook}
                </Text>
              </View>
            ) : null}

            {/* Bottom progress bar */}
            <View style={styles.progressBarWrap} pointerEvents="none">
              <View style={styles.progressTrack}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${Math.round(progressRatio * 100)}%` },
                  ]}
                />
              </View>
            </View>
          </View>

          {/* Upload / Record / Flip controls */}
          <View style={styles.controlsRow}>
            <Pressable
              style={({ pressed }) => [
                styles.sideControl,
                pressed && styles.pressed,
              ]}
              onPress={handleUploadVideo}
            >
              <View style={styles.controlTile}>
                <Feather name="upload" size={19} color={Colors.textPrimary} />
              </View>
              <Text style={styles.controlLabel}>Upload</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.recordOuterRing,
                pressed && styles.recordPressed,
              ]}
              onPress={handleToggleRecord}
            >
              <View
                style={[
                  styles.recordInner,
                  isRecording && styles.recordInnerActive,
                ]}
              />
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.sideControl,
                pressed && styles.pressed,
              ]}
              onPress={handleFlipCamera}
            >
              <View style={styles.controlTile}>
                <Feather
                  name="refresh-cw"
                  size={19}
                  color={Colors.textPrimary}
                />
              </View>
              <Text style={styles.controlLabel}>Flip</Text>
            </Pressable>
          </View>

          {/* Trim / Cover / Caption / AI tool pills */}
          <View style={styles.toolsRow}>
            {(
              [
                { id: 'trim', icon: 'scissors', label: 'Trim' },
                { id: 'cover', icon: 'image', label: 'Cover' },
                { id: 'caption', icon: 'align-left', label: 'Caption' },
              ] as const
            ).map((tool) => {
              const isSelected = activeTool === tool.id;
              return (
                <Pressable
                  key={tool.id}
                  style={({ pressed }) => [
                    styles.toolPill,
                    isSelected && styles.toolPillActive,
                    pressed && styles.pressed,
                  ]}
                  onPress={() =>
                    setActiveTool((prev) =>
                      prev === tool.id ? null : tool.id
                    )
                  }
                >
                  <Feather
                    name={tool.icon}
                    size={15}
                    color={isSelected ? Colors.accent : Colors.textMuted}
                  />
                  <Text
                    style={[
                      styles.toolLabel,
                      isSelected && styles.toolTextActive,
                    ]}
                  >
                    {tool.label}
                  </Text>
                </Pressable>
              );
            })}

            <Pressable
              style={({ pressed }) => [
                styles.aiToolPill,
                pressed && styles.pressed,
              ]}
              onPress={() => aiSheetRef.current?.present()}
            >
              <Ionicons name="sparkles-outline" size={15} color="#B4A6FF" />
              <Text style={styles.aiToolLabel}>AI</Text>
            </Pressable>
          </View>

          {/* Inline caption input when Caption tool is toggled */}
          {activeTool === 'caption' ? (
            <TextInput
              style={styles.captionInput}
              value={caption}
              onChangeText={setCaption}
              placeholder="Add a caption and #hashtags..."
              placeholderTextColor={Colors.placeholder}
            />
          ) : null}

          {/* Primary Publish reel CTA */}
          <AppButton label="Publish reel" onPress={handlePublish} />
        </View>
      </ScrollView>

      <AiCreatorSheet
        sheetRef={aiSheetRef}
        mode="reel"
        onApplyReel={(script) => {
          setAiScript(script);
          setCaption(script.caption);
          setActiveTool('caption');
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingBottom: 24,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 18,
  },

  // Viewfinder card
  viewfinder: {
    width: '100%',
    height: 396,
    borderRadius: 24,
    backgroundColor: '#192030',
    overflow: 'hidden',
    position: 'relative',
  },
  camera: {
    width: '100%',
    height: '100%',
  },
  videoPreviewFill: {
    height: '100%',
    borderRadius: 24,
    borderWidth: 0,
  },
  ambientGlow: {
    position: 'absolute',
    top: -36,
    right: -46,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: '#2B2358',
    opacity: 0.9,
  },
  deskSurface: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 94,
    backgroundColor: '#2B253A',
  },
  illustrationLayer: {
    flex: 1,
    paddingBottom: 42,
  },
  permissionOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 34,
    alignItems: 'center',
  },
  enableCameraPill: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
  },
  enableCameraText: {
    color: Colors.accentText,
    fontSize: 13,
    fontWeight: '700',
  },
  statusPill: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(10, 12, 18, 0.78)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  recDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#F86E87',
  },
  statusPillText: {
    color: Colors.textPrimary,
    fontSize: 12,
    fontWeight: '700',
  },
  retakePill: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: 'rgba(10, 12, 18, 0.82)',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  retakePillText: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: '700',
  },
  progressBarWrap: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.24)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: Colors.accent,
  },

  // Controls row
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingVertical: 4,
  },
  sideControl: {
    alignItems: 'center',
    gap: 6,
    width: 64,
  },
  controlTile: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlIcon: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '600',
    lineHeight: 16,
  },
  uploadTray: {
    width: 14,
    height: 4,
    borderLeftWidth: 1.5,
    borderRightWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: Colors.textPrimary,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
    marginTop: 1,
  },
  flipIcon: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: '500',
  },
  controlLabel: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  recordOuterRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3.5,
    borderColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
  },
  recordPressed: {
    transform: [{ scale: 0.95 }],
  },
  recordInner: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    backgroundColor: '#F86E87',
  },
  recordInnerActive: {
    width: 26,
    height: 26,
    borderRadius: 6,
  },

  // Tool pills row
  toolsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  toolPill: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  toolPillActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.statusSurface,
  },
  toolIcon: {
    color: Colors.textMuted,
    fontSize: 14,
  },
  toolLabel: {
    color: Colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  toolTextActive: {
    color: Colors.accent,
  },
  aiToolPill: {
    height: 46,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: '#16172A',
    borderWidth: 1,
    borderColor: '#6D5CE8',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  aiToolLabel: {
    color: '#D6CEFF',
    fontSize: 13,
    fontWeight: '700',
  },
  teleprompterCard: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 30,
    backgroundColor: 'rgba(13, 15, 24, 0.86)',
    borderWidth: 1,
    borderColor: '#6D5CE8',
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  teleprompterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teleprompterTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  teleprompterLabel: {
    color: '#B4A6FF',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  teleprompterText: {
    color: Colors.textPrimary,
    fontSize: 13,
    lineHeight: 18,
  },
  captionInput: {
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.accent,
    paddingHorizontal: 14,
    color: Colors.textPrimary,
    fontSize: 14,
  },
  pressed: {
    opacity: 0.82,
  },
});
