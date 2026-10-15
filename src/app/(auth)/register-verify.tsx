import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { OtpInput } from '@/components/ui/otp-input';
import { ScreenScroll } from '@/components/ui/screen';
import { useMockSession } from '@/lib/mock-session';

export default function RegisterVerifyScreen() {
  const { name = 'Mitra', phone = '' } = useLocalSearchParams<{ name?: string; phone?: string }>();
  const [code, setCode] = useState('');
  const { selectRole } = useMockSession();
  const formattedPhone = phone ? `+62 ${phone}` : 'nomor WhatsApp kamu';

  return (
    <View className="flex-1 bg-background">
      <AppBar title="Registrasi Mitra" stepLabel="2 dari 2" onBack={() => router.back()} className="pt-4" />
      <ScreenScroll contentClassName="px-5 pb-6">
        <View className="pb-5 pt-4">
          <View className="mb-4 h-12 w-12 items-center justify-center rounded-xl bg-primary-fixed/30">
            <Icon name="shield-check-outline" size={25} color="#018737" />
          </View>
          <AppText variant="headline-bold" className="text-3xl leading-tight">Verifikasi nomor.</AppText>
          <AppText className="mt-2 max-w-[340px] leading-6 text-on-surface-variant">
            Hai {name}, masukkan enam digit kode yang dikirim ke WhatsApp.
          </AppText>
        </View>

        <View className="gap-4 rounded-2xl border border-outline-variant/40 bg-white p-4">
          <View className="flex-row items-center justify-between rounded-xl bg-surface-container-low px-4 py-3">
            <View className="flex-row items-center gap-3">
              <Icon name="whatsapp" size={20} color="#018737" />
              <View>
                <AppText variant="label">Dikirim ke</AppText>
                <AppText variant="body-bold" className="mt-0.5">{formattedPhone}</AppText>
              </View>
            </View>
            <Pressable className="min-h-11 justify-center px-1" onPress={() => router.back()}>
              <AppText variant="body-bold" className="text-sm text-primary">Ubah</AppText>
            </Pressable>
          </View>

          <View className="gap-2">
            <AppText variant="body-bold" className="text-sm">Kode verifikasi</AppText>
            <OtpInput onComplete={setCode} />
          </View>

          <View className="flex-row items-center gap-2 rounded-xl bg-primary-fixed/15 px-3 py-3">
            <Icon name="timer-sand" size={19} color="#018737" />
            <AppText variant="label" className="flex-1 leading-5">Kode berlaku lima menit. Kirim ulang tersedia setelah 60 detik.</AppText>
          </View>

          <Button
            size="lg"
            disabled={code.length !== 6}
            onPress={() => {
              selectRole('mitra');
              router.replace('/(tabs)');
            }}
          >
            Verifikasi akun
          </Button>
        </View>

        <View className="mt-2 flex-row items-center justify-center gap-1">
          <AppText variant="label">Kode belum diterima?</AppText>
          <Pressable className="min-h-11 justify-center">
            <AppText variant="body-bold" className="text-sm text-primary">Kirim ulang</AppText>
          </Pressable>
        </View>
      </ScreenScroll>
    </View>
  );
}
