import { ChevronRight, type LucideIcon } from "lucide-react-native";
import { Pressable, StyleSheet, View } from "react-native";

import { AppText } from "@/components/AppText";
import { colors, radii, spacing } from "@/theme";

export function ParentMenuRow({
  icon: Icon,
  label,
  detail,
  expanded,
  onPress
}: {
  icon: LucideIcon;
  label: string;
  detail?: string;
  expanded?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={detail ? `${label}, ${detail}` : label}
      accessibilityRole="button"
      accessibilityState={expanded === undefined ? undefined : { expanded }}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={styles.icon}>
        <Icon color={colors.primary} size={20} />
      </View>
      <View style={styles.text}>
        <AppText variant="bodyStrong">{label}</AppText>
        {detail ? (
          <AppText variant="caption" color="muted">
            {detail}
          </AppText>
        ) : null}
      </View>
      <ChevronRight color={colors.muted} size={19} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    borderBottomColor: colors.borderSubtle,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    gap: spacing[12],
    minHeight: 56,
    paddingHorizontal: spacing[14],
    paddingVertical: spacing[8]
  },
  pressed: { backgroundColor: colors.surfaceAlt },
  icon: {
    alignItems: "center",
    backgroundColor: colors.primarySoft,
    borderRadius: radii.md,
    height: 36,
    justifyContent: "center",
    width: 36
  },
  text: { flex: 1 }
});
