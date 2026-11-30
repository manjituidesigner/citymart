import React, { useState, useEffect } from "react";
import { Animated, StyleSheet } from "react-native";
import Svg, { Circle, Path, G, Rect } from "react-native-svg";
import { Colors } from "../../../constants/theme";

export const LocationIllustration: React.FC = () => {
  // Use useState so Animated.Values are stable across renders without ref.current access
  const [scale] = useState(() => new Animated.Value(0.85));
  const [opacity] = useState(() => new Animated.Value(0));
  const [ring1] = useState(() => new Animated.Value(0.6));
  const [ring2] = useState(() => new Animated.Value(0.4));

  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, tension: 60, friction: 8 }),
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();

    // Pulsing rings
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(ring1, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(ring1, { toValue: 0.6, duration: 1200, useNativeDriver: true }),
      ])
    );
    const pulse2 = Animated.loop(
      Animated.sequence([
        Animated.delay(600),
        Animated.timing(ring2, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(ring2, { toValue: 0.4, duration: 1200, useNativeDriver: true }),
      ])
    );
    pulse.start();
    pulse2.start();
    return () => {
      pulse.stop();
      pulse2.stop();
    };
  }, [opacity, ring1, ring2, scale]);

  return (
    <Animated.View style={[styles.container, { transform: [{ scale }], opacity }]}>
      {/* Outer pulse ring */}
      <Animated.View style={[styles.ring, styles.ring1, { opacity: ring1 }]} />
      <Animated.View style={[styles.ring, styles.ring2, { opacity: ring2 }]} />

      {/* SVG illustration */}
      <Svg width={160} height={160} viewBox="0 0 160 160">
        {/* Background soft circle */}
        <Circle cx="80" cy="80" r="72" fill={Colors.primaryLight} />

        {/* Map grid lines */}
        <G opacity="0.18">
          {[40, 60, 80, 100, 120].map((y) => (
            <Path key={`h${y}`} d={`M20 ${y} L140 ${y}`} stroke={Colors.primary} strokeWidth="1" strokeDasharray="4,4" />
          ))}
          {[40, 60, 80, 100, 120].map((x) => (
            <Path key={`v${x}`} d={`M${x} 20 L${x} 140`} stroke={Colors.primary} strokeWidth="1" strokeDasharray="4,4" />
          ))}
        </G>

        {/* Small store building */}
        <Rect x="28" y="90" width="22" height="20" rx="3" fill={Colors.primary} opacity="0.25" />
        <Rect x="31" y="82" width="16" height="10" rx="2" fill={Colors.primary} opacity="0.35" />

        {/* Another building */}
        <Rect x="110" y="88" width="18" height="22" rx="3" fill={Colors.primary} opacity="0.2" />
        <Rect x="113" y="78" width="12" height="12" rx="2" fill={Colors.primary} opacity="0.3" />

        {/* Road */}
        <Path d="M20 110 Q80 105 140 110" stroke={Colors.primary} strokeWidth="2.5" fill="none" opacity="0.15" />

        {/* Location pin */}
        <Path
          d="M80 24 C67 24 56 35 56 48 C56 64 80 92 80 92 C80 92 104 64 104 48 C104 35 93 24 80 24 Z"
          fill={Colors.primary}
        />
        <Circle cx="80" cy="48" r="10" fill="#FFFFFF" />

        {/* Inner dot of pin */}
        <Circle cx="80" cy="48" r="4" fill={Colors.primary} />
      </Svg>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  ring: {
    position: "absolute",
    borderRadius: 9999,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  ring1: {
    width: 180,
    height: 180,
  },
  ring2: {
    width: 220,
    height: 220,
  },
});
