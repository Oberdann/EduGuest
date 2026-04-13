import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../../themes/theme';

export const schoolsScreenStyles = StyleSheet.create({
  search: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    color: colors.textPrimary,
    fontSize: typography.bodySize,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
});
