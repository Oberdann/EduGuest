import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../../themes/theme';

export const formFieldStyles = StyleSheet.create({
  input: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    color: colors.textPrimary,
    fontSize: typography.bodySize,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  label: {
    color: colors.textSecondary,
    fontSize: typography.labelSize,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  wrapper: {
    marginTop: spacing.md,
  },
});
