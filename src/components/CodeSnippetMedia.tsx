import { Platform, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';

export type CodeToken = {
  text: string;
  tone?: 'keyword' | 'fn' | 'plain' | 'accent';
};

type CodeSnippetMediaProps = {
  filename: string;
  lines: CodeToken[][];
};

const TOKEN_COLORS: Record<NonNullable<CodeToken['tone']>, string> = {
  keyword: '#9580FF',
  fn: '#5EEAD4',
  plain: '#E5E7EB',
  accent: Colors.accent,
};

export function CodeSnippetMedia({ filename, lines }: CodeSnippetMediaProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotRed]} />
          <View style={[styles.dot, styles.dotYellow]} />
          <View style={[styles.dot, styles.dotGreen]} />
        </View>
        <Text style={styles.filename}>{filename}</Text>
      </View>

      <View style={styles.codeArea}>
        {lines.map((line, lineIndex) => (
          <Text key={lineIndex} style={styles.codeLine}>
            {line.map((token, tokenIndex) => (
              <Text
                key={tokenIndex}
                style={{
                  color: TOKEN_COLORS[token.tone ?? 'plain'],
                }}
              >
                {token.text}
              </Text>
            ))}
          </Text>
        ))}
      </View>
    </View>
  );
}

const MONOSPACE_FONT = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0E111A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1E2332',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1B2030',
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  dotRed: {
    backgroundColor: '#F87171',
  },
  dotYellow: {
    backgroundColor: '#FACC15',
  },
  dotGreen: {
    backgroundColor: Colors.accent,
  },
  filename: {
    color: Colors.textMuted,
    fontSize: 12,
    fontFamily: MONOSPACE_FONT,
  },
  codeArea: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 4,
  },
  codeLine: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: MONOSPACE_FONT,
  },
});
