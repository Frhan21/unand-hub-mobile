import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthAppBar } from '@/features/auth/components/auth-app-bar';
import { AuthButton } from '@/features/auth/components/auth-button';
import { AuthField } from '@/features/auth/components/auth-field';
import { Reveal } from '@/features/auth/components/reveal';

export default function ForgotPasswordScreen() {
  const [phone, setPhone] = useState('');

  return (
    <View className="flex-1 bg-background">
      <AuthAppBar title="Lupa Kata Sandi" stepLabel="1 dari 2" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-6 pb-8" keyboardDismissMode="on-drag">
        <View className="pb-7 pt-6">
          <Reveal from="scale" duration={480}>
            <AppText className="max-w-[320px] font-headline-bold text-[28px] leading-8">
              Pulihkan akses akun.
            </AppText>
          </Reveal>
          <Reveal delay={90}>
            <AppText className="mt-2.5 max-w-[320px] font-body text-[15px] leading-6 text-on-surface-variant">
              Kami akan mengirim kode verifikasi ke WhatsApp yang terdaftar.
            </AppText>
          </Reveal>
        </View>

        <AuthField
          label="Nomor WhatsApp"
          prefix="+62"
          placeholder="812 3456 7890"
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
          value={phone}
          onChangeText={setPhone}
        />

        <Reveal delay={210} duration={420} from="fade">
          <View className="mt-4 flex-row items-start gap-2.5 rounded-xl bg-primary-fixed/15 px-4 py-3.5">
            <Icon name="information-outline" size={20} color="#018737" />
            <AppText variant="label" className="flex-1 font-body-medium text-[12px] leading-5">
              Demi keamanan, respons tetap sama meskipun nomor tidak terdaftar.
            </AppText>
          </View>
        </Reveal>

        <Reveal delay={280} duration={420}>
          <AuthButton
            className="mt-7"
            disabled={phone.replace(/\D/g, '').length < 9}
            onPress={() => router.push('/(auth)/reset-password')}
          >
            Kirim kode
          </AuthButton>
        </Reveal>

        <Reveal delay={350} duration={380} from="fade">
          <View className="mt-3 flex-row items-center justify-center gap-1">
            <AppText variant="label">Ingat kata sandi?</AppText>
            <Link href="/(auth)/sign-in" asChild>
              <Pressable className="min-h-11 justify-center px-1">
                <AppText variant="body-bold" className="text-sm text-primary">
                  Kembali masuk
                </AppText>
              </Pressable>
            </Link>
          </View>
        </Reveal>
      </ScreenScroll>
    </View>
  );
}
