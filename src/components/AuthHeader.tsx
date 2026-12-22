import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';

type AuthHeaderProps = {
  title: string;
  accentWord: string;
  subtitle: string;
  titleSize?: number;
};

export function AuthHeader({
  title,
  accentWord,
  subtitle,
  titleSize = 36,
}: AuthHeaderProps) {
  return (
    <View style={styles.headerBlock}>
      <Text
        style={[
          styles.headline,
          { fontSize: titleSize, lineHeight: titleSize + 6 },
        ]}
      >
        {title}
        <Text style={styles.headlineAccent}>{accentWord}</Text>
      </Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerBlock: {
    marginBottom: 24,
  },
  headline: {
    color: Colors.textPrimary,
    fontWeight: '800',
    letterSpacing: -0.9,
  },
  headlineAccent: {
    color: Colors.accent,
  },
  subtitle: {
    color: Colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
});
