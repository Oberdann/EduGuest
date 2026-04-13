import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../../themes/theme';

export const schoolDetailStyles = StyleSheet.create({
  header: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    marginBottom: spacing.lg,
    padding: spacing.md,
  },
  schoolAddress: {
    color: colors.textSecondary,
    fontSize: typography.titleSize - 2,
    marginBottom: 4,
  },
  schoolInfo: {
    color: colors.textMuted,
    fontSize: typography.labelSize,
    marginTop: 2,
  },
  schoolName: {
    color: colors.textPrimary,
    fontSize: typography.headingSize,
    fontWeight: '700',
    marginBottom: 4,
  },
  sectionTitle: {
    color: colors.textSecondary,
    fontSize: typography.labelSize,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
});
