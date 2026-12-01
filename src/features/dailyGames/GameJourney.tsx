import { Check, Copy, Hand, Headphones } from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/AppText";
import { colors, radii } from "@/theme";

const steps = [
  { label: "Tìm bóng", Icon: Hand },
  { label: "Chọn hình", Icon: Headphones },
  { label: "Tìm đôi", Icon: Copy }
] as const;

/** Session position only; never a score or a measure of the child's ability. */
export function GameJourney({ active }: { active?: number }) {
  return (
    <View
      accessible
      accessibilityLabel={
        active === undefined
          ? "Ba trò theo thứ tự: tìm bóng, chọn hình, tìm đôi"
          : `Trò ${active + 1} trên 3: ${steps[active]!.label}`
      }
      style={styles.row}
    >
      {steps.map(({ label, Icon }, index) => {
        const current = index === active;
        const done = active !== undefined && index < active;
        return (
          <View key={label} style={[styles.step, current && styles.current]}>
            {done ? (
              <Check size={18} color={colors.primary} />
            ) : (
              <Icon
                size={active === undefined ? 32 : 18}
                color={current ? colors.primaryDark : colors.primary}
              />
            )}
            <AppText variant="caption" style={current ? styles.currentText : styles.label}>
              {label}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 4 },
  step: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: "transparent"
  },
  current: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  currentText: { color: colors.primaryDark },
  label: { color: colors.muted }
});
