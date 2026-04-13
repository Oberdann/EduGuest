import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "../../themes/theme";

export const formFieldStyles = StyleSheet.create({
  wrapper: {
    marginTop: spacing.md,
  },
  label: {
    color: colors.textSecondary,
    fontSize: typography.labelSize,
    fontWeight: "600",
    marginBottom: spacing.xs,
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
});
