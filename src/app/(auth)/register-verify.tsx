import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { OtpInput } from '@/components/ui/otp-input';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthAppBar } from '@/features/auth/components/auth-app-bar';
import { AuthButton } from '@/features/auth/components/auth-button';
import { Reveal } from '@/features/auth/components/reveal';
import { Icon } from '@/components/ui/icon';

export default function RegisterVerifyScreen() {
  const { name = 'Mitra', phone = '' } = useLocalSearchParams<{ name?: string; phone?: string }>();
  const [code, setCode] = useState('');
  const [notice, setNotice] = useState(false);
  const formattedPhone = phone ? `+62 ${phone}` : 'nomor WhatsApp kamu';

  return (
    <View className="flex-1 bg-background">
      <AuthAppBar title="Registrasi Mitra" stepLabel="2 dari 2" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-6 pb-8" keyboardDismissMode="on-drag">
        <View className="pb-6 pt-6">
          <Reveal from="scale" duration={480}>
            <AppText className="max-w-[320px] font-headline-bold text-[28px] leading-8">
              Verifikasi nomor.
            </AppText>
          </Reveal>
          <Reveal delay={90}>
            <AppText className="mt-2.5 max-w-[320px] font-body text-[15px] leading-6 text-on-surface-variant">
              Hai {name}, masukkan enam digit kode yang dikirim ke WhatsApp.
            </AppText>
          </Reveal>
        </View>

        <Reveal delay={140} duration={420}>
          <View className="flex-row items-center gap-3 rounded-xl bg-primary-fixed/25 px-4 py-3.5">
            <View className="h-10 w-10 items-center justify-center rounded-lg bg-white/70">
              <Icon name="whatsapp" size={20} color="#018737" />
            </View>
            <View className="flex-1">
              <AppText variant="label" className="font-body-medium text-[12px]">
                Dikirim ke
              </AppText>
              <AppText variant="body-bold" className="mt-0.5 text-[15px]">
                {formattedPhone}
              </AppText>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ubah nomor WhatsApp"
              className="min-h-11 justify-center px-1"
              onPress={() => router.back()}
            >
              <AppText variant="body-bold" className="text-sm text-primary">
                Ubah
              </AppText>
            </Pressable>
          </View>
        </Reveal>

        <Reveal delay={220} duration={420} className="mt-6">
          <AppText variant="body-bold" className="mb-2 text-[13px]">
            Kode verifikasi
          </AppText>
          <OtpInput onComplete={setCode} />
        </Reveal>

        <Reveal delay={290} duration={420} from="fade">
          <View className="mt-5 flex-row items-center gap-2.5 rounded-xl bg-primary-fixed/15 px-4 py-3.5">
            <Icon name="timer-sand" size={19} color="#018737" />
            <AppText variant="label" className="flex-1 font-body-medium text-[12px] leading-5">
              Kode berlaku lima menit. Kirim ulang tersedia setelah 60 detik.
            </AppText>
          </View>
        </Reveal>

        {notice ? (
          <View accessibilityLiveRegion="polite" className="mt-5 rounded-xl bg-tertiary/20 px-4 py-3.5">
            <AppText variant="small" className="leading-5">
              Verifikasi registrasi belum terhubung ke server. Gunakan akun yang sudah terdaftar untuk masuk.
            </AppText>
          </View>
        ) : null}

        <Reveal delay={360} duration={420}>
          <AuthButton
            className="mt-7"
            disabled={code.length !== 6}
            onPress={() => setNotice(true)}
          >
            Verifikasi akun
          </AuthButton>
        </Reveal>

        <Reveal delay={430} duration={380} from="fade">
          <View className="mt-3 flex-row items-center justify-center gap-1">
            <AppText variant="label">Kode belum diterima?</AppText>
            <Pressable className="min-h-11 justify-center px-1">
              <AppText variant="body-bold" className="text-sm text-primary">
                Kirim ulang
              </AppText>
            </Pressable>
          </View>
        </Reveal>
      </ScreenScroll>
    </View>
  );
}
