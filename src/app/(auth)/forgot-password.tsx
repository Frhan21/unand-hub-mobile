import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { ScreenScroll } from '@/components/ui/screen';

export default function ForgotPasswordScreen() {
  const [phone, setPhone] = useState('');

  return (
    <View className="flex-1 bg-background">
      <AppBar title="Lupa Kata Sandi" stepLabel="1 dari 2" onBack={() => router.back()} className="pt-4" />
      <ScreenScroll contentClassName="px-5 pb-6">
        <View className="pb-5 pt-4">
          <View className="mb-4 h-12 w-12 items-center justify-center rounded-xl bg-primary-fixed/30">
            <Icon name="lock-reset" size={29} color="#006b2a" />
          </View>
          <AppText variant="headline-bold" className="max-w-[310px] text-3xl leading-tight">
            Pulihkan akses akun.
          </AppText>
          <AppText className="mt-3 max-w-[330px] leading-6 text-on-surface-variant">
            Kami akan mengirim kode verifikasi ke WhatsApp yang terdaftar.
          </AppText>
        </View>

        <View className="gap-4 rounded-2xl border border-outline-variant/40 bg-white p-4">
          <View className="gap-2">
            <AppText variant="body-bold" className="text-sm">Nomor WhatsApp</AppText>
            <View className="h-14 flex-row items-center rounded-xl border border-outline-variant/50 bg-surface-container-lowest">
              <View className="h-full justify-center border-r border-outline-variant/40 px-4">
                <AppText variant="body-bold">+62</AppText>
              </View>
              <TextInput
                accessibilityLabel="Nomor WhatsApp"
                className="h-full flex-1 px-4 font-body text-base text-on-surface"
                keyboardType="phone-pad"
                textContentType="telephoneNumber"
                placeholder="812 3456 7890"
                placeholderTextColor="#6e7a6d"
                value={phone}
                onChangeText={setPhone}
              />
            </View>
          </View>

          <View className="flex-row items-start gap-3 rounded-xl bg-primary-fixed/20 p-4">
            <Icon name="information-outline" size={21} color="#006b2a" />
            <AppText variant="label" className="flex-1 leading-5">
              Demi keamanan, respons tetap sama meskipun nomor tidak terdaftar.
            </AppText>
          </View>

          <Button size="lg" disabled={phone.replace(/\D/g, '').length < 9} onPress={() => router.push('/(auth)/reset-password')}>
            Kirim kode
          </Button>
        </View>

        <View className="mt-4 flex-row items-center justify-center gap-1">
          <AppText variant="label">Ingat kata sandi?</AppText>
          <Link href="/(auth)/sign-in" asChild>
            <Pressable className="min-h-11 justify-center">
              <AppText variant="body-bold" className="text-sm text-primary">Kembali masuk</AppText>
            </Pressable>
          </Link>
        </View>
      </ScreenScroll>
    </View>
  );
}
