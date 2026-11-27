import { Animated, StyleSheet, View } from "react-native";
import { colors } from "@/theme";

const palette = [
  colors.coral,
  colors.primary,
  colors.secondary,
  colors.blue,
  colors.celebrationGold
];
const particles = Array.from({ length: 12 }, (_, index) => ({
  reach: 44 + (index % 4) * 24,
  rise: 48 + Math.floor(index / 4) * 38 + (index % 2) * 12,
  color: palette[index % palette.length]!,
  round: index % 3 === 0
}));

/** One short, silent burst per side. Decorative overlay never intercepts game input. */
export function SideFireworks({ progress }: { progress: Animated.Value }) {
  return (
    <View
      testID="choice-side-fireworks"
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.overlay}
    >
      {([-1, 1] as const).map((side) =>
        particles.map((particle, index) => (
          <Animated.View
            key={`${side}:${index}`}
            style={[
              styles.particle,
              side === 1 ? styles.left : styles.right,
              {
                backgroundColor: particle.color,
                borderRadius: particle.round ? 8 : 2,
                height: particle.round ? 8 : 12,
                opacity: progress.interpolate({
                  inputRange: [0, 0.08, 0.65, 1],
                  outputRange: [0, 1, 1, 0]
                }),
                transform: [
                  {
                    translateX: progress.interpolate({
                      inputRange: [0, 0.65, 1],
                      outputRange: [0, side * particle.reach * 0.75, side * particle.reach]
                    })
                  },
                  {
                    translateY: progress.interpolate({
                      inputRange: [0, 0.6, 1],
                      outputRange: [0, -particle.rise, -particle.rise + 48]
                    })
                  },
                  {
                    rotate: progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [`${index * 30}deg`, `${index * 30 + side * 240}deg`]
                    })
                  }
                ]
              }
            ]}
          />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: "hidden",
    zIndex: 10
  },
  particle: { position: "absolute", top: "58%", width: 8 },
  left: { left: 4 },
  right: { right: 4 }
});
