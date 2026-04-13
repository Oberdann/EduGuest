import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../../themes/theme';

export const shiftSelectorStyles = StyleSheet.create({
  btn: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  btnActive: {
    backgroundColor: colors.brandPrimary,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  text: {
    color: colors.textSecondary,
    fontSize: typography.titleSize - 2,
    fontWeight: '600',
  },
  textActive: {
    color: colors.textWhite,
  },
});
