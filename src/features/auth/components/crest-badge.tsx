import { Image } from 'expo-image';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { HeritageColors } from '../heritage-colors';

const CREST_SOURCE = require('../../../../assets/images/Logo ptnbh.png');

/** Lapisan glow di belakang badge: [ukuran relatif, opacity] — falloff halus. */
const GLOW_LAYERS: [number, number][] = [
  [2.2, 0.05],
  [1.85, 0.07],
  [1.55, 0.09],
  [1.32, 0.12],
  [1.16, 0.16],
  [1.06, 0.2],
];

export interface CrestBadgeProps {
  /** Diameter badge dalam px. */
  size?: number;
}

/**
 * Crest Unand di dalam medali frosted, dengan pendaran emas berlapis di
 * belakangnya — cahaya pelita. Lapisan terluar bernapas pelan (pulse loop).
 */
export function CrestBadge({ size = 96 }: CrestBadgeProps) {
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1.08, { duration: 2600, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
    return () => cancelAnimation(pulse);
  }, [pulse]);

  const outerGlowStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      {GLOW_LAYERS.map(([scale, opacity], index) => {
        const glowSize = size * scale;
        const isOuter = index === 0;
        return (
          <Animated.View
            key={scale}
            pointerEvents="none"
            style={[
              styles.glow,
              isOuter && outerGlowStyle,
              {
                width: glowSize,
                height: glowSize,
                opacity,
                backgroundColor: HeritageColors.gold,
              },
            ]}
          />
        );
      })}

      <View style={[styles.badge, { width: size, height: size, padding: size * 0.17 }]}>
        <Image source={CREST_SOURCE} contentFit="contain" style={StyleSheet.absoluteFill} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    borderRadius: 9999,
  },
  badge: {
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden',
  },
});
