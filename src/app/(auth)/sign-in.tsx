import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, View, type LayoutChangeEvent } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthBackdrop } from '@/features/auth/components/auth-backdrop';
import { AuthButton } from '@/features/auth/components/auth-button';
import { AuthField, PasswordToggle } from '@/features/auth/components/auth-field';
import { CrestBadge } from '@/features/auth/components/crest-badge';
import { Reveal } from '@/features/auth/components/reveal';
import { HeritageColors } from '@/features/auth/heritage-colors';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { ApiError } from '@/services/api-client';

const ROLE_INDICATOR_INSET = 6;

export default function SignInScreen() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'mitra' | 'dosen'>('mitra');
  const [trackWidth, setTrackWidth] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { login } = useAuthSession();

  const indicatorX = useSharedValue(0);

  useEffect(() => {
    const segment = trackWidth > 0 ? (trackWidth - ROLE_INDICATOR_INSET * 2) / 2 : 0;
    indicatorX.value = withTiming(role === 'mitra' ? 0 : segment, {
      duration: 300,
      easing: Easing.out(Easing.cubic),
    });
  }, [indicatorX, role, trackWidth]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  const onTrackLayout = (event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width);
  };

  const chooseRole = (next: 'mitra' | 'dosen') => {
    setRole(next);
    setIdentifier('');
    setPassword('');
    setErrorMessage(null);
  };

  const submit = async () => {
    setSubmitting(true);
    setErrorMessage(null);
    try {
      await login(identifier.trim(), password);
      router.replace('/(tabs)');
    } catch (error) {
      setErrorMessage(
        error instanceof ApiError && error.status >= 500
          ? 'Layanan sedang bermasalah. Coba lagi nanti.'
          : 'Identifier atau kata sandi tidak valid.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScreenScroll
      className="flex-1"
      contentClassName="min-h-full"
      keyboardDismissMode="on-drag"
    >
      <AuthBackdrop />

      {/* Kanvas brand — pelita, wordmark, sapaan. */}
      <View className="px-6 pb-10">
        <Reveal from="scale" duration={540} className="items-center pt-2">
          <CrestBadge size={92} />
        </Reveal>
        <Reveal delay={140} className="items-center">
          <AppText className="mt-5 font-headline-bold text-[17px] tracking-tight text-white">
            Unand Hub
          </AppText>
        </Reveal>
        <Reveal delay={230} className="items-center">
          <AppText className="mt-7 max-w-[300px] text-center font-headline-bold text-[30px] leading-9 text-white">
            Selamat datang kembali.
          </AppText>
          <AppText className="mt-3 max-w-[300px] text-center font-body text-[15px] leading-6 text-white/70">
            Masuk untuk melanjutkan kolaborasi bersama Universitas Andalas.
          </AppText>
        </Reveal>
      </View>

      {/* Sheet form — ivory, melayang di atas kanvas. */}
      <View className="flex-1">
        <View className="flex-1 rounded-t-[32px] bg-background px-6 pb-7 pt-8" style={styles.sheet}>
          <Reveal delay={60} duration={380}>
            <View
              accessibilityRole="tablist"
              className="relative flex-row rounded-full bg-surface-container p-1.5"
              onLayout={onTrackLayout}
            >
              <Animated.View
                pointerEvents="none"
                className="absolute rounded-full bg-white"
                style={[
                  indicatorStyle,
                  {
                    top: ROLE_INDICATOR_INSET,
                    bottom: ROLE_INDICATOR_INSET,
                    left: ROLE_INDICATOR_INSET,
                    width: trackWidth > 0 ? (trackWidth - ROLE_INDICATOR_INSET * 2) / 2 : 0,
                    shadowColor: '#003D16',
                    shadowOffset: { width: 0, height: 3 },
                    shadowOpacity: 0.14,
                    shadowRadius: 8,
                    elevation: 3,
                  },
                ]}
              />
              {(['mitra', 'dosen'] as const).map((item) => (
                <Pressable
                  key={item}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: role === item }}
                  className="z-10 h-11 flex-1 items-center justify-center rounded-full active:opacity-70"
                  onPress={() => chooseRole(item)}
                >
                  <AppText
                    variant="body-bold"
                    className={role === item ? 'text-[15px] text-primary' : 'text-[15px] text-on-surface-variant'}
                  >
                    {item === 'mitra' ? 'Mitra' : 'Dosen'}
                  </AppText>
                </Pressable>
              ))}
            </View>
          </Reveal>

          <View className="mt-6 gap-4">
            <AuthField
              label={role === 'mitra' ? 'Nomor WhatsApp' : 'Email institusi'}
              icon={role === 'mitra' ? 'whatsapp' : 'email-outline'}
              accessibilityLabel={role === 'mitra' ? 'Nomor WhatsApp' : 'Email institusi'}
              placeholder={role === 'mitra' ? '08xx xxxx xxxx' : 'nama@unand.ac.id'}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType={role === 'mitra' ? 'phone-pad' : 'email-address'}
              inputMode={role === 'mitra' ? 'tel' : 'email'}
              value={identifier}
              onChangeText={setIdentifier}
            />

            <AuthField
              label="Kata sandi"
              icon="lock-outline"
              accessibilityLabel="Kata sandi"
              placeholder="Masukkan kata sandi"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              rightSlot={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
            />
          </View>

          <Reveal delay={280} duration={360} className="mt-1 flex-row justify-end">
            {role === 'mitra' ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Lupa kata sandi"
                hitSlop={8}
                className="min-h-9 justify-center px-1"
                onPress={() => router.push('/(auth)/forgot-password')}
              >
                <AppText variant="body-bold" className="text-sm text-primary">
                  Lupa kata sandi?
                </AppText>
              </Pressable>
            ) : null}
          </Reveal>

          {errorMessage ? (
            <AppText accessibilityRole="alert" className="mt-3 text-center text-sm text-error">
              {errorMessage}
            </AppText>
          ) : null}

          <Reveal delay={330} duration={380}>
            <AuthButton
              className="mt-4"
              disabled={!identifier || !password}
              loading={submitting}
              onPress={submit}
            >
              Masuk
            </AuthButton>
          </Reveal>

          <Reveal delay={390} duration={380}>
            {role === 'mitra' ? (
              <View className="mt-5 flex-row items-center justify-center gap-1">
                <AppText variant="label">Belum punya akun?</AppText>
                <Pressable className="min-h-11 justify-center" onPress={() => router.push('/(auth)/register')}>
                  <AppText variant="body-bold" className="text-sm text-primary">
                    Daftar sebagai Mitra
                  </AppText>
                </Pressable>
              </View>
            ) : null}
          </Reveal>

          <View className="flex-1 justify-end">
            <Reveal delay={460} duration={420} from="fade">
              <AppText variant="label" className="text-center text-sm font-body text-on-surface-variant/80">
                Copyright © {new Date().getFullYear()} LPPM Universitas Andalas
              </AppText>
            </Reveal>
          </View>
        </View>
      </View>
    </ScreenScroll>
  );
}

const styles = {
  sheet: {
    shadowColor: HeritageColors.shadow,
    shadowOffset: { width: 0, height: -14 },
    shadowOpacity: 0.3,
    shadowRadius: 44,
    elevation: 8,
  },
} as const;
