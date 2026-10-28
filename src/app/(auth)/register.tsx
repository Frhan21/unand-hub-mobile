import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthAppBar } from '@/features/auth/components/auth-app-bar';
import { AuthButton } from '@/features/auth/components/auth-button';
import { AuthField, PasswordToggle } from '@/features/auth/components/auth-field';
import { Reveal } from '@/features/auth/components/reveal';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const phoneDigits = phone.replace(/\D/g, '');
  const mismatch = confirmation.length > 0 && password !== confirmation;
  const valid =
    name.trim().length >= 3 &&
    phoneDigits.length >= 9 &&
    password.length >= 8 &&
    password === confirmation;

  return (
    <View className="flex-1 bg-background">
      <AuthAppBar title="Registrasi Mitra" stepLabel="1 dari 2" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-6 pb-8" keyboardDismissMode="on-drag">
        <View className="pb-7 pt-6">
          <Reveal from="scale" duration={480}>
            <AppText className="max-w-[320px] font-headline-bold text-[28px] leading-8">
              Buat akun mitra.
            </AppText>
          </Reveal>
          <Reveal delay={90}>
            <AppText className="mt-2.5 max-w-[320px] font-body text-[15px] leading-6 text-on-surface-variant">
              Lengkapi data akun sebelum verifikasi nomor WhatsApp.
            </AppText>
          </Reveal>
        </View>

        <View className="gap-4">
          <AuthField
            label="Nama lengkap"
            icon="account-outline"
            placeholder="Nama sesuai identitas"
            autoCapitalize="words"
            textContentType="name"
            value={name}
            onChangeText={setName}
          />

          <AuthField
            label="Nomor WhatsApp"
            prefix="+62"
            placeholder="812 3456 7890"
            keyboardType="phone-pad"
            textContentType="telephoneNumber"
            value={phone}
            onChangeText={setPhone}
          />

          <AuthField
            label="Kata sandi"
            icon="lock-outline"
            placeholder="Minimal 8 karakter"
            hint="Gunakan minimal delapan karakter."
            secureTextEntry={!showPassword}
            textContentType="newPassword"
            value={password}
            onChangeText={setPassword}
            rightSlot={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
          />

          <AuthField
            label="Konfirmasi kata sandi"
            placeholder="Ulangi kata sandi"
            error={mismatch ? 'Kata sandi belum sama.' : null}
            secureTextEntry={!showPassword}
            textContentType="newPassword"
            value={confirmation}
            onChangeText={setConfirmation}
          />
        </View>

        <Reveal delay={410} duration={380}>
          <AuthButton
            className="mt-7"
            disabled={!valid}
            onPress={() =>
              router.push({
                pathname: '/(auth)/register-verify',
                params: { name: name.trim(), phone: phoneDigits },
              })
            }
          >
            Kirim kode verifikasi
          </AuthButton>
        </Reveal>

        <Reveal delay={470} duration={380} from="fade">
          <AppText variant="label" className="mt-5 text-center font-body text-[13px] leading-5">
            Dengan melanjutkan, kamu menyetujui Syarat Layanan dan Kebijakan Privasi.
          </AppText>
        </Reveal>

        <Reveal delay={530} duration={380} from="fade">
          <View className="mt-2 flex-row items-center justify-center gap-1">
            <AppText variant="label">Sudah punya akun?</AppText>
            <Link href="/(auth)/sign-in" asChild>
              <Pressable className="min-h-11 justify-center px-1">
                <AppText variant="body-bold" className="text-sm text-primary">
                  Masuk
                </AppText>
              </Pressable>
            </Link>
          </View>
        </Reveal>
      </ScreenScroll>
    </View>
  );
}
