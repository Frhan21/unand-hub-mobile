import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { OtpInput } from '@/components/ui/otp-input';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthAppBar } from '@/features/auth/components/auth-app-bar';
import { AuthButton } from '@/features/auth/components/auth-button';
import { AuthField, PasswordToggle } from '@/features/auth/components/auth-field';
import { Reveal } from '@/features/auth/components/reveal';

export default function ResetPasswordScreen() {
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const valid = code.length === 6 && password.length >= 8 && password === confirmation;
  const mismatch = confirmation.length > 0 && password !== confirmation;

  return (
    <View className="flex-1 bg-background">
      <AuthAppBar title="Lupa Kata Sandi" stepLabel="2 dari 2" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-6 pb-8" keyboardDismissMode="on-drag">
        <View className="pb-7 pt-6">
          <Reveal from="scale" duration={480}>
            <AppText className="max-w-[320px] font-headline-bold text-[28px] leading-8">
              Buat kata sandi baru.
            </AppText>
          </Reveal>
          <Reveal delay={90}>
            <AppText className="mt-2.5 max-w-[320px] font-body text-[15px] leading-6 text-on-surface-variant">
              Verifikasi kode WhatsApp, lalu gunakan kata sandi yang mudah kamu ingat.
            </AppText>
          </Reveal>
        </View>

        <Reveal delay={140} duration={420}>
          <View className="flex-row items-center justify-between">
            <AppText variant="body-bold" className="text-[13px]">
              Kode verifikasi
            </AppText>
            <View className="rounded-full bg-primary-fixed/30 px-3 py-1">
              <AppText variant="body-bold" className="text-[11px] text-primary">
                WhatsApp
              </AppText>
            </View>
          </View>
          <View className="mt-2.5">
            <OtpInput onComplete={setCode} />
          </View>
          <View className="mt-2 flex-row items-center justify-center gap-1">
            <AppText variant="label">Kode belum diterima?</AppText>
            <Pressable className="min-h-9 justify-center px-1">
              <AppText variant="body-bold" className="text-sm text-primary">
                Kirim ulang
              </AppText>
            </Pressable>
          </View>
        </Reveal>

        <View className="mt-6 gap-4">
          <AuthField
            label="Kata sandi baru"
            icon="lock-outline"
            placeholder="Minimal 8 karakter"
            hint="Gunakan minimal delapan karakter."
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
            rightSlot={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
          />

          <AuthField
            label="Konfirmasi kata sandi"
            placeholder="Ulangi kata sandi baru"
            error={mismatch ? 'Kata sandi belum sama.' : null}
            secureTextEntry={!showPassword}
            value={confirmation}
            onChangeText={setConfirmation}
            rightSlot={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
          />
        </View>

        <Reveal delay={350} duration={420}>
          <AuthButton className="mt-7" disabled={!valid} onPress={() => router.replace('/(auth)/sign-in')}>
            Simpan kata sandi
          </AuthButton>
        </Reveal>

        <Reveal delay={420} duration={380} from="fade">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ubah nomor WhatsApp"
            className="mt-3 min-h-11 items-center justify-center"
            onPress={() => router.back()}
          >
            <AppText variant="body-bold" className="text-sm text-primary">
              Ubah nomor WhatsApp
            </AppText>
          </Pressable>
        </Reveal>
      </ScreenScroll>
    </View>
  );
}
