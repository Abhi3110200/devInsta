import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { HeartIcon, ShareIcon } from '@/components/NavIcons';
import { ScreenTopBar } from '@/components/ScreenTopBar';
import { Colors } from '@/constants/colors';

type CommentSegment = {
  text: string;
  isCode?: boolean;
};

type CommentItem = {
  id: string;
  author: string;
  initials: string;
  avatarColor: string;
  timeAgo: string;
  segments: CommentSegment[];
  likes: number;
  replies?: CommentItem[];
};

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 'c-1',
    author: 'meera.ui',
    initials: 'MI',
    avatarColor: '#F46D7A',
    timeAgo: '1 h',
    segments: [{ text: 'Clean helper. Would you add a cancel method too?' }],
    likes: 12,
    replies: [
      {
        id: 'c-1-1',
        author: 'rohan.dev',
        initials: 'RK',
        avatarColor: '#5EEAD4',
        timeAgo: '48 min',
        segments: [
          { text: 'Yes, I will return it with the function. A ' },
          { text: 'useRef', isCode: true },
          { text: ' works well in React.' },
        ],
        likes: 8,
      },
    ],
  },
  {
    id: 'c-2',
    author: 'kabir.ml',
    initials: 'KB',
    avatarColor: '#9580FF',
    timeAgo: '22 min',
    segments: [{ text: 'Used this in my search box today. Fewer API calls.' }],
    likes: 3,
  },
];

function parseCommentText(raw: string): CommentSegment[] {
  const parts = raw.split(/(`[^`]+`)/g).filter(Boolean);
  return parts.map((part) =>
    part.startsWith('`') && part.endsWith('`')
      ? { text: part.slice(1, -1), isCode: true }
      : { text: part }
  );
}

export default function CommentsScreen() {
  useLocalSearchParams<{ id?: string | string[] }>();

  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState('');
  const [replyingTo, setReplyingTo] = useState<{
    parentId: string;
    author: string;
  } | null>(null);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/feed');
    }
  };

  const handleToggleLike = (commentId: string) => {
    setLikedIds((prev) => ({
      ...prev,
      [commentId]: !prev[commentId],
    }));
  };

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;

    const newItem: CommentItem = {
      id: `c-${Date.now()}`,
      author: 'aisha.codes',
      initials: 'AS',
      avatarColor: Colors.accent,
      timeAgo: 'Just now',
      segments: parseCommentText(text),
      likes: 0,
    };

    if (replyingTo) {
      setComments((prev) =>
        prev.map((item) =>
          item.id === replyingTo.parentId
            ? { ...item, replies: [...(item.replies ?? []), newItem] }
            : item
        )
      );
      setReplyingTo(null);
    } else {
      setComments((prev) => [...prev, newItem]);
    }

    setDraft('');
  };

  const renderComment = (
    item: CommentItem,
    parentId: string,
    isReply = false
  ) => {
    const isLiked = Boolean(likedIds[item.id]);
    const likeCount = item.likes + (isLiked ? 1 : 0);

    return (
      <View
        key={item.id}
        style={[styles.commentBlock, isReply && styles.replyIndent]}
      >
        <View style={styles.commentRow}>
          <Avatar
            initials={item.initials}
            backgroundColor={item.avatarColor}
            size={isReply ? 32 : 36}
          />

          <View style={styles.commentContent}>
            <View style={styles.commentHeader}>
              <Text style={styles.authorName}>{item.author}</Text>
              <Text style={styles.timeText}>{item.timeAgo}</Text>
            </View>

            <Text style={styles.commentBody}>
              {item.segments.map((seg, idx) =>
                seg.isCode ? (
                  <Text key={idx} style={styles.inlineCode}>
                    {` ${seg.text} `}
                  </Text>
                ) : (
                  <Text key={idx}>{seg.text}</Text>
                )
              )}
            </Text>

            <View style={styles.metaRow}>
              <Pressable
                onPress={() =>
                  setReplyingTo({ parentId, author: item.author })
                }
                hitSlop={6}
              >
                <Text style={styles.metaAction}>Reply</Text>
              </Pressable>
              <Text style={styles.metaLikes}>
                {likeCount} {likeCount === 1 ? 'like' : 'likes'}
              </Text>
            </View>
          </View>

          <Pressable
            style={styles.likeButton}
            onPress={() => handleToggleLike(item.id)}
            hitSlop={10}
          >
            <HeartIcon
              color={isLiked ? Colors.accent : Colors.textMuted}
              size={16}
              filled={isLiked}
            />
          </Pressable>
        </View>

        {item.replies?.map((reply) => renderComment(reply, item.id, true))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScreenTopBar title="Comments" onBack={handleBack} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.listContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.listInner}>
            {comments.map((comment) => renderComment(comment, comment.id))}
          </View>
        </ScrollView>

        {/* Bottom composer bar */}
        <View style={styles.composerContainer}>
          <View style={styles.composerInner}>
            {replyingTo ? (
              <View style={styles.replyBanner}>
                <Text style={styles.replyBannerText}>
                  Replying to{' '}
                  <Text style={styles.replyBannerAuthor}>
                    @{replyingTo.author}
                  </Text>
                </Text>
                <Pressable onPress={() => setReplyingTo(null)} hitSlop={8}>
                  <Text style={styles.replyCancel}>×</Text>
                </Pressable>
              </View>
            ) : null}

            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                value={draft}
                onChangeText={setDraft}
                placeholder={
                  replyingTo
                    ? `Reply to ${replyingTo.author}...`
                    : 'Add a comment'
                }
                placeholderTextColor={Colors.placeholder}
                returnKeyType="send"
                onSubmitEditing={handleSend}
              />

              <Pressable
                style={({ pressed }) => [
                  styles.sendButton,
                  pressed && styles.sendButtonPressed,
                ]}
                onPress={handleSend}
              >
                <ShareIcon color={Colors.accentText} size={17} />
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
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
  listContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 24,
  },
  listInner: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 22,
  },
  commentBlock: {
    gap: 18,
  },
  replyIndent: {
    marginLeft: 44,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  commentContent: {
    flex: 1,
    gap: 5,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  authorName: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
  timeText: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  commentBody: {
    color: '#E5E7EB',
    fontSize: 14,
    lineHeight: 21,
  },
  inlineCode: {
    fontFamily: MONOSPACE_FONT,
    fontSize: 12.5,
    color: '#5EEAD4',
    backgroundColor: '#1A2232',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 2,
  },
  metaAction: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  metaLikes: {
    color: Colors.placeholder,
    fontSize: 12,
  },
  likeButton: {
    paddingTop: 4,
    paddingLeft: 4,
  },

  // Bottom composer
  composerContainer: {
    backgroundColor: '#11141C',
    borderTopWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
  },
  composerInner: {
    width: '100%',
    maxWidth: 432,
    alignSelf: 'center',
    gap: 8,
  },
  replyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
  },
  replyBannerText: {
    color: Colors.textMuted,
    fontSize: 12,
  },
  replyBannerAuthor: {
    color: Colors.accent,
    fontWeight: '600',
  },
  replyCancel: {
    color: Colors.textMuted,
    fontSize: 16,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 46,
    borderRadius: 999,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 18,
    color: Colors.textPrimary,
    fontSize: 14,
  },
  sendButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },
});
