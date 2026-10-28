import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { HeritageColors } from '../heritage-colors';

/** Partikel emas kecil — posisi relatif terhadap kanvas, berkedip pelan. */
const PARTICLES = [
  { x: '11%', y: '8%', size: 5, base: 0.2, delta: 0.16, delay: 0 },
  { x: '86%', y: '13%', size: 4, base: 0.17, delta: 0.14, delay: 400 },
  { x: '71%', y: '5%', size: 3, base: 0.14, delta: 0.12, delay: 900 },
  { x: '28%', y: '21%', size: 3, base: 0.2, delta: 0.1, delay: 1400 },
  { x: '91%', y: '33%', size: 5, base: 0.13, delta: 0.12, delay: 300 },
  { x: '7%', y: '37%', size: 4, base: 0.15, delta: 0.12, delay: 700 },
  { x: '56%', y: '16%', size: 3, base: 0.22, delta: 0.14, delay: 1100 },
  { x: '43%', y: '4%', size: 3, base: 0.17, delta: 0.1, delay: 1600 },
] as const;

const TWINKLE_MS = 3400;

function Particle({ spec }: { spec: (typeof PARTICLES)[number] }) {
  const opacity = useSharedValue<number>(spec.base);

  useEffect(() => {
    opacity.value = withDelay(
      spec.delay,
      withRepeat(
        withSequence(
          withTiming(spec.base + spec.delta, { duration: TWINKLE_MS / 2, easing: Easing.inOut(Easing.quad) }),
          withTiming(spec.base, { duration: TWINKLE_MS / 2, easing: Easing.inOut(Easing.quad) }),
        ),
        -1,
        false,
      ),
    );
    return () => cancelAnimation(opacity);
  }, [opacity, spec.base, spec.delta, spec.delay]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.particle,
        animatedStyle,
        { left: spec.x, top: spec.y, width: spec.size, height: spec.size, backgroundColor: HeritageColors.gold },
      ]}
    />
  );
}

export interface AuthBackdropProps {
  /** Tambahkan pendaran emas hangat di horizon bawah (untuk splash). */
  horizon?: boolean;
}

/**
 * Kanvas "Warisan Andalas": gradient hutan gelap → emerald dengan lapisan
 * cahaya lembut dan partikel emas. Ditempatkan absolute full-screen di
 * belakang konten. Ide visualnya: cahaya pelita pada logo Unand.
 */
export function AuthBackdrop({ horizon = false }: AuthBackdropProps) {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient
        style={StyleSheet.absoluteFill}
        colors={[HeritageColors.canvasTop, HeritageColors.canvasMid, HeritageColors.canvasDeep]}
        locations={[0, 0.52, 1]}
      />

      {/* Lapisan cahaya lembut — menggantikan ornamen keras, murni atmosfer. */}
      <View style={[styles.aurora, styles.auroraTopLeft]} />
      <View style={[styles.aurora, styles.auroraTopRight]} />
      <View style={[styles.aurora, styles.auroraLowRight, { backgroundColor: 'rgba(231, 198, 95, 0.05)' }]} />

      {horizon ? (
        <LinearGradient
          style={styles.horizon}
          colors={['rgba(231, 198, 95, 0)', 'rgba(231, 198, 95, 0.13)']}
          locations={[0, 1]}
        />
      ) : null}

      {PARTICLES.map((spec, index) => (
        <Particle key={index} spec={spec} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  aurora: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: 'rgba(255, 255, 255, 0.045)',
  },
  auroraTopLeft: {
    width: 360,
    height: 360,
    top: -150,
    left: -130,
    backgroundColor: 'rgba(255, 255, 255, 0.035)',
  },
  auroraTopRight: {
    width: 440,
    height: 440,
    top: -210,
    right: -170,
    backgroundColor: 'rgba(255, 255, 255, 0.028)',
  },
  auroraLowRight: {
    width: 320,
    height: 320,
    bottom: -110,
    right: -120,
  },
  horizon: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 210,
  },
  particle: {
    position: 'absolute',
    borderRadius: 9999,
  },
});
