import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from '../../themes/theme';

export const schoolDetailStyles = StyleSheet.create({
  header: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  schoolName: {
    color: colors.textPrimary,
    fontSize: typography.headingSize,
    fontWeight: '700',
    marginBottom: 4,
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
  sectionTitle: {
    color: colors.textSecondary,
    fontSize: typography.labelSize,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
});