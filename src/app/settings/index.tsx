import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useState, type ComponentProps } from 'react';
import { ActivityIndicator, Pressable, Switch, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';

type IconName = ComponentProps<typeof Icon>['name'];

interface RowSpec {
  icon: IconName;
  title: string;
  subtitle: string;
  /** Status ketersediaan — row nonaktif ditandai jelas tanpa chevron menyesatkan. */
  status: 'ready' | 'waiting' | 'info';
  statusLabel?: string;
}

const SECURITY_ROWS: RowSpec[] = [
  {
    icon: 'lock-outline',
    title: 'Ubah kata sandi',
    subtitle: 'Perbarui kata sandi akun Anda',
    status: 'waiting',
    statusLabel: 'Menunggu API akun',
  },
  {
    icon: 'cellphone-key',
    title: 'Sesi perangkat',
    subtitle: 'Lihat perangkat yang sedang masuk',
    status: 'waiting',
    statusLabel: 'Menunggu API sesi',
  },
];

const SUPPORT_ROWS: RowSpec[] = [
  {
    icon: 'help-circle-outline',
    title: 'Pusat bantuan',
    subtitle: 'Panduan penggunaan Unand Hub',
    status: 'waiting',
    statusLabel: 'Segera',
  },
];

export default function SettingsScreen() {
  const { signOut } = useAuthSession();
  const [notifications, setNotifications] = useState(true);
  const [signingOut, setSigningOut] = useState(false);
  const version = Constants.expoConfig?.version ?? '1.0.0';

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      // Session service membersihkan kondisi lokal meski request ke server
      // gagal — aplikasi tetap kembali ke sign-in.
      await signOut();
    } finally {
      router.replace('/(auth)/sign-in');
    }
  };

  return (
    <SafeAreaContainer>
      <View className="flex-1 bg-background">
        <AppBar title="Pengaturan & Keamanan" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5 pb-10 pt-4">
          <AppText variant="headline-bold" className="text-xl">
            Preferensi
          </AppText>
          <View className="mt-3 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest px-4 shadow-ambient">
            <View className="min-h-[76px] flex-row items-center gap-4 py-3">
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/20">
                <Icon name="bell-outline" size={22} color="#018737" />
              </View>
              <View className="flex-1">
                <AppText variant="body-bold">Notifikasi dalam aplikasi</AppText>
                <AppText variant="small" className="mt-1">
                  Preferensi contoh — belum tersimpan ke server
                </AppText>
              </View>
              <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: '#D5DDD6', true: '#B7E7C2' }} thumbColor="#018737" />
            </View>
          </View>

          <AppText variant="headline-bold" className="mb-3 mt-7 text-xl">
            Keamanan
          </AppText>
          <View className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
            {SECURITY_ROWS.map((row, index) => (
              <StatusRow key={row.title} row={row} last={index === SECURITY_ROWS.length - 1} />
            ))}
          </View>

          <AppText variant="headline-bold" className="mb-3 mt-7 text-xl">
            Dukungan
          </AppText>
          <View className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
            {SUPPORT_ROWS.map((row) => (
              <StatusRow key={row.title} row={row} last={false} />
            ))}
            {/* Informasi versi — data nyata dari expo-constants, tanpa chevron. */}
            <View className="min-h-[76px] flex-row items-center gap-4 px-4 py-3">
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/20">
                <Icon name="information-outline" size={22} color="#018737" />
              </View>
              <View className="flex-1">
                <AppText variant="body-bold">Tentang aplikasi</AppText>
                <AppText variant="small" className="mt-1">
                  Unand Hub · Versi {version}
                </AppText>
              </View>
            </View>
          </View>

          <Button
            variant="danger"
            className="mt-8"
            disabled={signingOut}
            onPress={handleSignOut}
            accessibilityLabel="Keluar dari akun"
          >
            {signingOut ? (
              <View className="flex-row items-center gap-2">
                <ActivityIndicator size="small" color="#ffffff" />
                <AppText variant="body-bold" className="text-on-primary">
                  Keluar…
                </AppText>
              </View>
            ) : (
              'Keluar dari akun'
            )}
          </Button>
          <AppText variant="small" className="mt-3 text-center">
            Keluar menggunakan sesi perangkat; kegagalan jaringan tetap membawa Anda ke halaman masuk.
          </AppText>
        </ScreenScroll>
      </View>
    </SafeAreaContainer>
  );
}

function StatusRow({ row, last }: { row: RowSpec; last: boolean }) {
  const unavailable = row.status !== 'ready';

  if (unavailable) {
    return (
      <View
        accessibilityState={{ disabled: true }}
        className={`min-h-[76px] flex-row items-center gap-4 px-4 py-3 opacity-80 ${last ? '' : 'border-b border-outline-variant/20'}`}
      >
        <View className="h-11 w-11 items-center justify-center rounded-xl bg-surface-container-high">
          <Icon name={row.icon} size={22} color="#718076" />
        </View>
        <View className="flex-1">
          <AppText variant="body-bold">{row.title}</AppText>
          <AppText variant="small" className="mt-1">
            {row.subtitle}
          </AppText>
        </View>
        <View className="rounded-full bg-surface-container-high px-2.5 py-1">
          <AppText variant="small" className="font-body-bold text-[11px] text-on-surface-variant">
            {row.statusLabel ?? 'Belum tersedia'}
          </AppText>
        </View>
      </View>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      className={`min-h-[76px] flex-row items-center gap-4 px-4 py-3 active:bg-surface-container-low ${last ? '' : 'border-b border-outline-variant/20'}`}
    >
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/20">
        <Icon name={row.icon} size={22} color="#018737" />
      </View>
      <View className="flex-1">
        <AppText variant="body-bold">{row.title}</AppText>
        <AppText variant="small" className="mt-1">
          {row.subtitle}
        </AppText>
      </View>
      <Icon name="chevron-right" size={20} color="#718076" />
    </Pressable>
  );
}
