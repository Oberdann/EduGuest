import { StyleSheet } from "react-native";
import { colors, radius, spacing, typography } from "../../themes/theme";

export const shiftSelectorStyles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  btn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.sm,
    backgroundColor: colors.bgCard,
  },
  btnActive: {
    backgroundColor: colors.brandPrimary,
  },
  text: {
    color: colors.textSecondary,
    fontWeight: "600",
    fontSize: typography.titleSize - 2,
  },
  textActive: {
    color: colors.textWhite,
  },
});
