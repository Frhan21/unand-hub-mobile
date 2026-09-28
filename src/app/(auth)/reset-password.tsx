import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { OtpInput } from '@/components/ui/otp-input';
import { ScreenScroll } from '@/components/ui/screen';

export default function ResetPasswordScreen() {
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const valid = code.length === 6 && password.length >= 8 && password === confirmation;
  const mismatch = confirmation.length > 0 && password !== confirmation;

  return (
    <View className="flex-1 bg-background">
      <AppBar title="Lupa Kata Sandi" stepLabel="2 dari 2" onBack={() => router.back()} className="pt-4" />
      <ScreenScroll contentClassName="px-5 pb-6">
        <View className="pb-5 pt-4">
          <View className="mb-4 h-12 w-12 items-center justify-center rounded-xl bg-primary-fixed/30">
            <Icon name="form-textbox-password" size={28} color="#006b2a" />
          </View>
          <AppText variant="headline-bold" className="max-w-[320px] text-3xl leading-tight">
            Buat kata sandi baru.
          </AppText>
          <AppText className="mt-3 max-w-[340px] leading-6 text-on-surface-variant">
            Verifikasi kode WhatsApp, lalu gunakan kata sandi yang mudah kamu ingat.
          </AppText>
        </View>

        <View className="gap-4 rounded-2xl border border-outline-variant/40 bg-white p-4">
          <View className="gap-3">
            <View className="flex-row items-center justify-between">
              <AppText variant="body-bold" className="text-sm">Kode verifikasi</AppText>
              <View className="rounded-full bg-primary-fixed/25 px-3 py-1">
                <AppText variant="body-bold" className="text-xs text-primary">WhatsApp</AppText>
              </View>
            </View>
            <OtpInput onComplete={setCode} />
            <View className="flex-row items-center justify-center gap-1">
              <AppText variant="label">Kode belum diterima?</AppText>
              <Pressable className="min-h-11 justify-center">
                <AppText variant="body-bold" className="text-sm text-primary">Kirim ulang</AppText>
              </Pressable>
            </View>
          </View>

          <View className="h-px bg-outline-variant/40" />

          <View className="gap-2">
            <AppText variant="body-bold" className="text-sm">Kata sandi baru</AppText>
            <View className="h-14 flex-row items-center rounded-xl border border-outline-variant/50 bg-surface-container-lowest pl-4">
              <Icon name="lock-outline" size={20} color="#006b2a" />
              <TextInput
                accessibilityLabel="Kata sandi baru"
                className="h-full flex-1 px-3 font-body text-base text-on-surface"
                placeholder="Minimal 8 karakter"
                placeholderTextColor="#6e7a6d"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                className="h-14 w-14 items-center justify-center"
                onPress={() => setShowPassword((value) => !value)}
              >
                <Icon name={showPassword ? 'eye-outline' : 'eye-off-outline'} size={20} color="#3e4a3e" />
              </Pressable>
            </View>
            <AppText variant="label">Gunakan minimal delapan karakter.</AppText>
          </View>

          <View className="gap-2">
            <AppText variant="body-bold" className="text-sm">Konfirmasi kata sandi</AppText>
            <View className={mismatch ? 'h-14 rounded-xl border border-error bg-error-container/30' : 'h-14 rounded-xl border border-outline-variant/50 bg-surface-container-lowest'}>
              <TextInput
                accessibilityLabel="Konfirmasi kata sandi"
                className="h-full px-4 font-body text-base text-on-surface"
                placeholder="Ulangi kata sandi baru"
                placeholderTextColor="#6e7a6d"
                secureTextEntry={!showPassword}
                value={confirmation}
                onChangeText={setConfirmation}
              />
            </View>
            {mismatch ? <AppText variant="label" className="text-error">Kata sandi belum sama.</AppText> : null}
          </View>

          <Button size="lg" disabled={!valid} onPress={() => router.replace('/(auth)/sign-in')}>
            Simpan kata sandi
          </Button>
        </View>

        <Pressable className="mt-4 min-h-12 items-center justify-center" onPress={() => router.back()}>
          <AppText variant="body-bold" className="text-sm text-primary">Ubah nomor WhatsApp</AppText>
        </Pressable>
      </ScreenScroll>
    </View>
  );
}
