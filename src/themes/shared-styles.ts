import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "./theme";

export const sharedStyles = StyleSheet.create({
  // Layout
  centered: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    padding: spacing.md,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
  scrollContent: {
    padding: spacing.lg,
  },

  // Form
  label: {
    color: colors.textSecondary,
    fontSize: typography.labelSize,
    fontWeight: "600",
    marginBottom: spacing.xs,
    marginTop: spacing.md,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: colors.bgCard,
    color: colors.textPrimary,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: typography.bodySize,
  },

  // Buttons
  btnSubmit: {
    backgroundColor: colors.brandPrimary,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: "center",
    marginTop: spacing.xl,
  },
  btnSubmitText: {
    color: colors.textWhite,
    fontWeight: "700",
    fontSize: typography.buttonSize,
  },
  btnCancel: {
    padding: spacing.md,
    alignItems: "center",
    marginTop: spacing.sm,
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
    textAlign: "center",
    marginTop: 40,
    fontSize: typography.bodySize,
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    marginBottom: 12,
    overflow: "hidden",
  },
  cardBody: {
    padding: spacing.md,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: typography.titleSize,
    fontWeight: "600",
    marginBottom: 4,
  },
  cardSub: {
    color: colors.textSecondary,
    fontSize: typography.labelSize,
  },
  cardActions: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: colors.bgBorder,
  },
  btnEdit: {
    flex: 1,
    padding: 10,
    alignItems: "center",
    backgroundColor: colors.brandDark,
  },
  btnDelete: {
    flex: 1,
    padding: 10,
    alignItems: "center",
    backgroundColor: colors.brandDanger,
  },
  btnActionText: {
    color: colors.textPrimary,
    fontWeight: "600",
    fontSize: typography.labelSize,
  },

  // FAB
  fab: {
    position: "absolute",
    bottom: 24,
    left: spacing.md,
    right: spacing.md,
    backgroundColor: colors.brandPrimary,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: "center",
  },
  fabText: {
    color: colors.textWhite,
    fontWeight: "700",
    fontSize: typography.buttonSize,
  },
});
