import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { AuthBackdrop } from '@/features/auth/components/auth-backdrop';
import { CrestBadge } from '@/features/auth/components/crest-badge';
import { Reveal } from '@/features/auth/components/reveal';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { targetRouteForSession } from '@/features/post-login/model/session-route';

/** Rentang waktu bar emas mengisi (setelah delay). */
const PROGRESS_DELAY = 350;
const PROGRESS_DURATION = 1750;
/** Momen layar mulai menyerah ke halaman berikutnya. */
const FINISH_AT = 2450;
const EXIT_MS = 300;

/**
 * Splash "Warisan Andalas": pelita logo menyala, wordmark dan tagline naik,
 * bar emas mengisi — lalu otomatis menuju tujuan sesi: sign-in bila belum
 * masuk, langsung (tabs) bila sesi terautentikasi. Tap di mana pun untuk
 * melewati; selama pemeriksaan sesi masih berjalan, keluar ditunda —
 * bukan memaksa pindah ke layar yang salah.
 */
export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { status } = useAuthSession();
  /** Waktu habis atau sudah di-tap; keluar tetap menunggu status sesi final. */
  const [timeUp, setTimeUp] = useState(false);
  const settled = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const progress = useSharedValue(0);
  const exit = useSharedValue(0);

  /** Tujuan hanya final setelah waktu habis/di-tap DAN sesi selesai diperiksa. */
  const target = timeUp ? targetRouteForSession(status) : null;

  useEffect(() => {
    progress.value = withDelay(
      PROGRESS_DELAY,
      withTiming(1, { duration: PROGRESS_DURATION, easing: Easing.inOut(Easing.quad) }),
    );
    timers.current.push(setTimeout(() => setTimeUp(true), FINISH_AT));
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, [progress]);

  useEffect(() => {
    if (settled.current || !target) return;
    settled.current = true;
    exit.value = withTiming(1, { duration: EXIT_MS, easing: Easing.in(Easing.quad) });
    timers.current.push(setTimeout(() => router.replace(target), EXIT_MS + 40));
  }, [target, exit]);

  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: progress.value }],
    transformOrigin: 'left',
  }));

  const exitStyle = useAnimatedStyle(() => ({
    opacity: 1 - exit.value,
    transform: [{ scale: 1 + 0.03 * exit.value }],
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Lewati pembuka dan lanjutkan"
      className="flex-1 bg-[#012A12]"
      onPress={() => setTimeUp(true)}
    >
      <StatusBar style="light" />
      <Animated.View style={[StyleSheet.absoluteFill, exitStyle]}>
        <AuthBackdrop horizon />

        <View className="flex-1 items-center px-8">
          <View style={{ height: insets.top }} />
          <View className="flex-[0.36]" />

          <Reveal from="scale" duration={560}>
            <CrestBadge size={104} />
          </Reveal>

          <Reveal delay={170} className="items-center">
            <AppText className="mt-7 font-headline-bold text-[34px] leading-10 text-white">
              Unand Hub
            </AppText>
            <AppText className="mt-2.5 text-center font-body text-[15px] leading-6 text-white/70">
              Kolaborasi yang berdampak
            </AppText>
          </Reveal>

          <View className="flex-1" />

          <Reveal delay={320} className="w-full items-center" from="fade">
            <View className="h-[5px] w-44 overflow-hidden rounded-full bg-white/15">
              <Animated.View className="h-full w-full rounded-full bg-[#E7C65F]" style={fillStyle} />
            </View>
            <AppText className="mt-6 font-body text-[11px] text-white/45">
              {timeUp && status === 'loading' ? 'Memeriksa sesi…' : 'LPPM Universitas Andalas'}
            </AppText>
          </Reveal>

          <View style={{ height: insets.bottom + 30 }} />
        </View>
      </Animated.View>
    </Pressable>
  );
}
