import { useEffect, type ReactNode } from 'react';
import type { ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

type RevealFrom = 'up' | 'down' | 'scale' | 'fade';

export interface RevealProps {
  children: ReactNode;
  /** Delay sebelum animasi mulai, dalam ms. */
  delay?: number;
  /** Durasi animasi, dalam ms. */
  duration?: number;
  /** Arah entrance. */
  from?: RevealFrom;
  /** Jarak travel untuk arah `up`/`down`, dalam px. */
  distance?: number;
  className?: string;
  style?: ViewStyle | (ViewStyle | undefined)[];
}

/**
 * Wrapper entrance halus untuk motion "profesional": elemen muncul berurutan
 * (staggered) dengan naik sebentar + fade. Transform/opacity saja agar tetap
 * di UI thread. Menghormati reduce-motion OS (travel dihilangkan).
 */
export function Reveal({
  children,
  delay = 0,
  duration = 420,
  from = 'up',
  distance = 18,
  className,
  style,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      reduceMotion ? 0 : delay,
      withTiming(1, {
        duration: reduceMotion ? 140 : duration,
        easing: Easing.out(Easing.cubic),
      }),
    );
    return () => cancelAnimation(progress);
  }, [delay, duration, progress, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => {
    const t = progress.value;
    const travel = reduceMotion ? 0 : distance;
    switch (from) {
      case 'up':
        return { opacity: t, transform: [{ translateY: (1 - t) * travel }] };
      case 'down':
        return { opacity: t, transform: [{ translateY: -(1 - t) * travel }] };
      case 'scale':
        return { opacity: t, transform: [{ scale: 0.86 + 0.14 * t }] };
      case 'fade':
      default:
        return { opacity: t };
    }
  });

  return (
    <Animated.View className={className} style={[style, animatedStyle]}>
      {children}
    </Animated.View>
  );
}
