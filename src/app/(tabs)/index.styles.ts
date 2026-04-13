import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../../themes/theme';

export const schoolsScreenStyles = StyleSheet.create({
  search: {
    backgroundColor: colors.bgCard,
    color: colors.textPrimary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    marginBottom: spacing.md,
    fontSize: typography.bodySize,
  },
});