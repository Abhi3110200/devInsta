import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Colors } from '@/constants/colors';

export type SocialProvider = 'GitHub' | 'Google';

type SocialAuthButtonsProps = {
  onSelectProvider: (provider: SocialProvider) => void;
  showDivider?: boolean;
  dividerLabel?: string;
};

export function SocialAuthButtons({
  onSelectProvider,
  showDivider = false,
  dividerLabel = 'or continue with',
}: SocialAuthButtonsProps) {
  return (
    <View style={styles.wrapper}>
      {showDivider ? (
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>{dividerLabel}</Text>
          <View style={styles.dividerLine} />
        </View>
      ) : null}

      <View style={styles.socialRow}>
        <AppButton
          label="GitHub"
          variant="secondary"
          style={styles.socialButton}
          onPress={() => onSelectProvider('GitHub')}
        />
        <AppButton
          label="Google"
          variant="secondary"
          style={styles.socialButton}
          onPress={() => onSelectProvider('Google')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 14,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    color: Colors.placeholder,
    fontSize: 12,
    fontWeight: '500',
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
  },
  socialButton: {
    flex: 1,
  },
});
