import { StyleSheet } from 'react-native';
import { colors, radius, spacing, typography } from './theme';

export const sharedStyles = StyleSheet.create({
  // Layout
  centered: {
    alignItems: 'center',
    backgroundColor: colors.bgPrimary,
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    backgroundColor: colors.bgPrimary,
    flex: 1,
    padding: spacing.md,
  },
  scrollContainer: {
    backgroundColor: colors.bgPrimary,
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },

  // Form
  // eslint-disable-next-line react-native/sort-styles
  label: {
    color: colors.textSecondary,
    fontSize: typography.labelSize,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
    marginTop: spacing.md,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    color: colors.textPrimary,
    fontSize: typography.bodySize,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },

  // Buttons
  btnSubmit: {
    alignItems: 'center',
    backgroundColor: colors.brandPrimary,
    borderRadius: radius.lg,
    marginTop: spacing.xl,
    padding: spacing.md,
  },
  btnSubmitText: {
    color: colors.textWhite,
    fontSize: typography.buttonSize,
    fontWeight: '700',
  },
  btnCancel: {
    alignItems: 'center',
    marginTop: spacing.sm,
    padding: spacing.md,
  },
  btnCancelText: {
    color: colors.textMuted,
    fontSize: typography.bodySize,
  },

  // List / Card
  list: {
    paddingBottom: 100,
  },
  empty: {
    color: colors.textMuted,
    fontSize: typography.bodySize,
    marginTop: 40,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    marginBottom: 12,
    overflow: 'hidden',
  },
  cardBody: {
    padding: spacing.md,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: typography.titleSize,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardSub: {
    color: colors.textSecondary,
    fontSize: typography.labelSize,
  },
  cardActions: {
    borderTopColor: colors.bgBorder,
    borderTopWidth: 1,
    flexDirection: 'row',
  },
  btnEdit: {
    alignItems: 'center',
    backgroundColor: colors.brandDark,
    flex: 1,
    padding: 10,
  },
  btnDelete: {
    alignItems: 'center',
    backgroundColor: colors.brandDanger,
    flex: 1,
    padding: 10,
  },
  btnActionText: {
    color: colors.textPrimary,
    fontSize: typography.labelSize,
    fontWeight: '600',
  },

  // FAB
  fab: {
    alignItems: 'center',
    backgroundColor: colors.brandPrimary,
    borderRadius: radius.lg,
    bottom: 24,
    left: spacing.md,
    padding: spacing.md,
    position: 'absolute',
    right: spacing.md,
  },
  fabText: {
    color: colors.textWhite,
    fontSize: typography.buttonSize,
    fontWeight: '700',
  },
});
