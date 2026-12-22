import { Feather, Ionicons } from '@expo/vector-icons';
import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Platform,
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
import { DashboardShowcaseMedia } from '@/components/DashboardShowcaseMedia';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { VideoPreview } from '@/components/VideoPreview';
import { Colors } from '@/constants/colors';

type ComposerMode = 'media' | 'code';

type UploadedMediaItem = {
  id: string;
  uri: string;
  type: 'image' | 'video';
  durationMs?: number | null;
};

function formatDuration(durationMs?: number | null): string {
  if (!durationMs || durationMs <= 0) return 'VID';
  const totalSeconds = Math.max(1, Math.round(durationMs / 1000));
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function PhotosTabIcon({ color }: { color: string }) {
  return <Feather name="image" size={16} color={color} />;
}

function CodeTabIcon({ color }: { color: string }) {
  return <Feather name="align-left" size={16} color={color} />;
}

export default function CreatePostScreen() {
  const aiSheetRef = useRef<BottomSheetModal>(null);
  const [mode, setMode] = useState<ComposerMode>('media');
  const [mediaItems, setMediaItems] = useState<UploadedMediaItem[]>([]);
  const [selectedMediaId, setSelectedMediaId] = useState<string | null>(null);
  const [isPicking, setIsPicking] = useState(false);

  const [caption, setCaption] = useState('');
  const [captionFocused, setCaptionFocused] = useState(false);
  const [filename, setFilename] = useState('snippet.ts');
  const [code, setCode] = useState(
    'export const ship = (idea: string) => {\n  return `Built ${idea}`;\n};'
  );

  const selectedMedia =
    mediaItems.find((item) => item.id === selectedMediaId) ??
    mediaItems[0] ??
    null;

  const handleBack = () => {
    router.navigate('/feed');
  };

  const ensureMediaPermission = async (): Promise<boolean> => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.granted) {
      return true;
    }

    Alert.alert(
      'Media access needed',
      'Allow photo and video library access in Settings to upload media.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() },
      ]
    );
    return false;
  };

  const handlePickMedia = async (
    mediaTypes: ('images' | 'videos')[] = ['images', 'videos']
  ) => {
    if (isPicking) return;

    try {
      setIsPicking(true);
      const hasPermission = await ensureMediaPermission();
      if (!hasPermission) return;

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes,
        allowsMultipleSelection: true,
        selectionLimit: 10,
        quality: 0.9,
        videoMaxDuration: 60,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const added: UploadedMediaItem[] = result.assets.map((asset, index) => ({
        id: `${Date.now()}-${index}-${asset.assetId ?? asset.uri}`,
        uri: asset.uri,
        type: asset.type === 'video' ? 'video' : 'image',
        durationMs: asset.duration,
      }));

      setMediaItems((prev) => [...prev, ...added]);
      setSelectedMediaId(added[0].id);
    } catch {
      Alert.alert(
        'Upload error',
        'Could not open your media library. Please try again.'
      );
    } finally {
      setIsPicking(false);
    }
  };

  const handleRemoveMedia = (id: string) => {
    setMediaItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (selectedMediaId === id) {
        setSelectedMediaId(next[0]?.id ?? null);
      }
      return next;
    });
  };

  const handlePublish = () => {
    if (mode === 'media' && mediaItems.length === 0) {
      Alert.alert(
        'Add media first',
        'Select at least one photo or video from your library before publishing.'
      );
      return;
    }

    if (mode === 'code' && !code.trim()) {
      Alert.alert('Add code', 'Write or paste a code snippet before publishing.');
      return;
    }

    const mediaSummary =
      mode === 'media'
        ? `${mediaItems.length} ${mediaItems.length === 1 ? 'item' : 'items'} ready`
        : filename.trim() || 'snippet.ts';

    Alert.alert(
      'Post published',
      `${mediaSummary}${caption.trim() ? ` — ${caption.trim()}` : ''}`,
      [
        {
          text: 'View feed',
          onPress: () => {
            setCaption('');
            setMediaItems([]);
            setSelectedMediaId(null);
            router.navigate('/feed');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScreenTopBar title="New post" onBack={handleBack} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            {/* Photos / Code segmented control */}
            <View style={styles.segmentedControl}>
              <Pressable
                style={[
                  styles.segmentButton,
                  mode === 'media' && styles.segmentButtonActive,
                ]}
                onPress={() => setMode('media')}
              >
                <PhotosTabIcon
                  color={mode === 'media' ? Colors.accentText : Colors.textMuted}
                />
                <Text
                  style={[
                    styles.segmentLabel,
                    mode === 'media' && styles.segmentLabelActive,
                  ]}
                >
                  Photos
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.segmentButton,
                  mode === 'code' && styles.segmentButtonActive,
                ]}
                onPress={() => setMode('code')}
              >
                <CodeTabIcon
                  color={mode === 'code' ? Colors.accentText : Colors.textMuted}
                />
                <Text
                  style={[
                    styles.segmentLabel,
                    mode === 'code' && styles.segmentLabelActive,
                  ]}
                >
                  Code
                </Text>
              </Pressable>
            </View>

            {/* Preview / Editor area */}
            {mode === 'media' ? (
              <>
                {selectedMedia ? (
                  <View style={styles.selectedPreviewWrapper}>
                    {selectedMedia.type === 'video' ? (
                      <VideoPreview
                        key={selectedMedia.id}
                        uri={selectedMedia.uri}
                      />
                    ) : (
                      <Image
                        source={{ uri: selectedMedia.uri }}
                        style={styles.selectedImage}
                        contentFit="cover"
                        transition={180}
                      />
                    )}

                    <View style={styles.previewBadge}>
                      <Text style={styles.previewBadgeText}>
                        {selectedMedia.type === 'video'
                          ? `VIDEO · ${formatDuration(selectedMedia.durationMs)}`
                          : 'PHOTO'}
                      </Text>
                    </View>

                    <Pressable
                      style={({ pressed }) => [
                        styles.removeButton,
                        pressed && styles.thumbPressed,
                      ]}
                      onPress={() => handleRemoveMedia(selectedMedia.id)}
                      hitSlop={8}
                    >
                      <Text style={styles.removeButtonText}>×</Text>
                    </Pressable>
                  </View>
                ) : (
                  <Pressable
                    style={({ pressed }) => [
                      styles.emptyPreviewCard,
                      pressed && styles.thumbPressed,
                    ]}
                    onPress={() => handlePickMedia(['images', 'videos'])}
                  >
                    <View style={styles.emptyPreviewBackdrop} pointerEvents="none">
                      <DashboardShowcaseMedia showCarouselControls={false} />
                    </View>
                    <View style={styles.emptyOverlay}>
                      <View style={styles.uploadPill}>
                        <Text style={styles.uploadPillText}>
                          {isPicking
                            ? 'Opening library...'
                            : '+ Upload photo or video'}
                        </Text>
                      </View>
                    </View>
                  </Pressable>
                )}

                {/* Quick upload pills for Photo / Video */}
                <View style={styles.mediaActionsRow}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.mediaActionChip,
                      pressed && styles.thumbPressed,
                    ]}
                    onPress={() => handlePickMedia(['images'])}
                  >
                    <Text style={styles.mediaActionChipText}>+ Photo</Text>
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => [
                      styles.mediaActionChip,
                      pressed && styles.thumbPressed,
                    ]}
                    onPress={() => handlePickMedia(['videos'])}
                  >
                    <Text style={styles.mediaActionChipText}>+ Video</Text>
                  </Pressable>
                </View>

                {/* Thumbnail strip + Add tile */}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.thumbsRow}
                >
                  {mediaItems.map((item) => {
                    const isSelected = item.id === selectedMedia?.id;
                    return (
                      <Pressable
                        key={item.id}
                        onPress={() => setSelectedMediaId(item.id)}
                        style={({ pressed }) => [
                          styles.thumb,
                          isSelected && styles.thumbSelected,
                          pressed && styles.thumbPressed,
                        ]}
                      >
                        {item.type === 'image' ? (
                          <Image
                            source={{ uri: item.uri }}
                            style={styles.thumbImage}
                            contentFit="cover"
                          />
                        ) : (
                          <View style={styles.videoThumbPlaceholder}>
                            <Text style={styles.videoPlayGlyph}>▶</Text>
                            <Text style={styles.videoDurationTag}>
                              {formatDuration(item.durationMs)}
                            </Text>
                          </View>
                        )}
                      </Pressable>
                    );
                  })}

                  <Pressable
                    style={({ pressed }) => [
                      styles.addThumb,
                      pressed && styles.thumbPressed,
                    ]}
                    onPress={() => handlePickMedia(['images', 'videos'])}
                  >
                    <Feather name="plus" size={22} color={Colors.textMuted} />
                  </Pressable>
                </ScrollView>
              </>
            ) : (
              <View style={styles.codeEditorCard}>
                <View style={styles.codeEditorHeader}>
                  <View style={styles.editorDots}>
                    <View
                      style={[styles.editorDot, { backgroundColor: '#F87171' }]}
                    />
                    <View
                      style={[styles.editorDot, { backgroundColor: '#FACC15' }]}
                    />
                    <View
                      style={[
                        styles.editorDot,
                        { backgroundColor: Colors.accent },
                      ]}
                    />
                  </View>
                  <TextInput
                    style={styles.filenameInput}
                    value={filename}
                    onChangeText={setFilename}
                    placeholder="filename.ts"
                    placeholderTextColor={Colors.placeholder}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
                <TextInput
                  style={styles.codeInput}
                  value={code}
                  onChangeText={setCode}
                  multiline
                  textAlignVertical="top"
                  placeholder="// Paste or write your code snippet"
                  placeholderTextColor={Colors.placeholder}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            )}

            {/* Caption input + AI Copilot trigger */}
            <View style={styles.captionGroup}>
              <View style={styles.captionHeaderRow}>
                <Text style={styles.captionLabel}>Caption</Text>
                <Pressable
                  style={({ pressed }) => [
                    styles.aiTriggerPill,
                    pressed && styles.thumbPressed,
                  ]}
                  onPress={() => aiSheetRef.current?.present()}
                >
                  <Ionicons
                    name="sparkles-outline"
                    size={13}
                    color="#B4A6FF"
                  />
                  <Text style={styles.aiTriggerText}>
                    {mode === 'code' ? 'AI Code & Caption' : 'AI Caption'}
                  </Text>
                </Pressable>
              </View>
              <TextInput
                style={[
                  styles.captionInput,
                  captionFocused && styles.captionInputFocused,
                ]}
                value={caption}
                onChangeText={setCaption}
                onFocus={() => setCaptionFocused(true)}
                onBlur={() => setCaptionFocused(false)}
                placeholder="What did you build? Add #tags"
                placeholderTextColor={Colors.placeholder}
                multiline
                textAlignVertical="top"
              />
            </View>

            {/* Primary Publish button */}
            <AppButton label="Publish post" onPress={handlePublish} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <AiCreatorSheet
        sheetRef={aiSheetRef}
        mode={mode === 'code' ? 'code-post' : 'media-post'}
        currentCode={code}
        currentFilename={filename}
        mediaCount={Math.max(1, mediaItems.length)}
        onApplyPost={(suggestion) => {
          if (suggestion.filename) setFilename(suggestion.filename);
          if (suggestion.code) setCode(suggestion.code);
          if (suggestion.caption) setCaption(suggestion.caption);
        }}
      />
    </SafeAreaView>
  );
}

const MONOSPACE_FONT = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 36,
  },
  container: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 16,
  },

  // Segmented control
  segmentedControl: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 4,
    gap: 6,
  },
  segmentButton: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  segmentButtonActive: {
    backgroundColor: Colors.accent,
  },
  segmentLabel: {
    color: Colors.textMuted,
    fontSize: 14,
    fontWeight: '700',
  },
  segmentLabelActive: {
    color: Colors.accentText,
  },

  // Segment icons
  photoIconFrame: {
    width: 16,
    height: 14,
    borderRadius: 3,
    borderWidth: 1.5,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  photoIconSun: {
    position: 'absolute',
    top: 2,
    left: 2.5,
    width: 3,
    height: 3,
    borderRadius: 1.5,
  },
  photoIconPeak: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 5,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginLeft: 2,
  },
  codeIconBox: {
    width: 15,
    gap: 2.5,
  },
  codeIconLine: {
    height: 1.7,
    borderRadius: 1,
  },

  // Selected photo/video preview
  selectedPreviewWrapper: {
    position: 'relative',
    borderRadius: 18,
    overflow: 'hidden',
  },
  selectedImage: {
    width: '100%',
    height: 248,
    borderRadius: 18,
    backgroundColor: '#0E111A',
  },
  previewBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(13, 15, 20, 0.82)',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  previewBadgeText: {
    color: Colors.accent,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  removeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(13, 15, 20, 0.85)',
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    color: Colors.textPrimary,
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '600',
  },

  // Empty upload state
  emptyPreviewCard: {
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
  },
  emptyPreviewBackdrop: {
    opacity: 0.45,
  },
  emptyOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadPill: {
    backgroundColor: 'rgba(13, 15, 20, 0.88)',
    borderWidth: 1,
    borderColor: Colors.accent,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  uploadPillText: {
    color: Colors.accent,
    fontSize: 14,
    fontWeight: '700',
  },

  // Quick photo / video picker chips
  mediaActionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  mediaActionChip: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaActionChipText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },

  // Thumbnails strip
  thumbsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  thumb: {
    width: 68,
    height: 68,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
  },
  thumbImage: {
    width: '100%',
    height: '100%',
  },
  videoThumbPlaceholder: {
    flex: 1,
    backgroundColor: '#13262B',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  videoPlayGlyph: {
    color: Colors.accent,
    fontSize: 16,
  },
  videoDurationTag: {
    color: Colors.textPrimary,
    fontSize: 10,
    fontWeight: '700',
  },
  thumbSelected: {
    borderColor: Colors.accent,
  },
  thumbPressed: {
    opacity: 0.82,
  },
  addThumb: {
    width: 68,
    height: 68,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#2A3042',
    backgroundColor: '#11141C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addThumbPlus: {
    color: Colors.textMuted,
    fontSize: 22,
    fontWeight: '400',
  },

  // Code editor mode
  codeEditorCard: {
    backgroundColor: '#0E111A',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  codeEditorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1B2030',
  },
  editorDots: {
    flexDirection: 'row',
    gap: 6,
  },
  editorDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  filenameInput: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: 13,
    fontFamily: MONOSPACE_FONT,
    padding: 0,
  },
  codeInput: {
    minHeight: 170,
    padding: 14,
    color: '#E5E7EB',
    fontSize: 13,
    lineHeight: 20,
    fontFamily: MONOSPACE_FONT,
  },

  // Caption
  captionGroup: {
    gap: 8,
    marginTop: 2,
  },
  captionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  captionLabel: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  aiTriggerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#16172A',
    borderWidth: 1,
    borderColor: '#6D5CE8',
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  aiTriggerText: {
    color: '#D6CEFF',
    fontSize: 12,
    fontWeight: '700',
  },
  captionInput: {
    minHeight: 74,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 14,
    color: Colors.textPrimary,
    fontSize: 15,
  },
  captionInputFocused: {
    borderColor: Colors.accent,
  },
});
