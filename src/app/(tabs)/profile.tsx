import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { images } from '@/mocks/data';

interface MenuItem {
  icon:
    | 'account-outline'
    | 'file-document-outline'
    | 'history'
    | 'notebook-outline'
    | 'cog-outline'
    | 'help-circle-outline';
  title: string;
  subtitle: string;
  badge?: string;
  onPress?: () => void;
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    title: 'Akun & Legalitas',
    items: [
      {
        icon: 'account-outline',
        title: 'Informasi Pribadi',
        subtitle: 'Kontak, institusi, jabatan & biodata',
      },
      {
        icon: 'file-document-outline',
        title: 'Dokumen Mitra',
        subtitle: 'SK pengangkatan, izin usaha & legalitas',
        badge: 'Siap',
      },
    ],
  },
  {
    title: 'Aktivitas Kolaborasi',
    items: [
      {
        icon: 'history',
        title: 'Riwayat Pengajuan',
        subtitle: 'Daftar submission pengabdian masyarakat',
        badge: '3 Aktif',
        onPress: () => router.push('/project'),
      },
      {
        icon: 'notebook-outline',
        title: 'Catatan Logbook',
        subtitle: 'Dokumentasi progres kegiatan lapangan',
        onPress: () => router.push('/logbook'),
      },
    ],
  },
  {
    title: 'Preferensi & Dukungan',
    items: [
      {
        icon: 'cog-outline',
        title: 'Pengaturan & Keamanan',
        subtitle: 'Notifikasi, sandi & sesi login',
      },
      {
        icon: 'help-circle-outline',
        title: 'Pusat Bantuan & FAQ',
        subtitle: 'Panduan tata kelola kemitraan Unand',
      },
    ],
  },
];

export default function ProfileScreen() {
  return (
    <SafeAreaContainer edges={['top']}>
      <ScreenScroll contentClassName="pb-36 pt-2">
        {/* Header Hero Banner */}
        <View className="relative mx-5 overflow-hidden rounded-2xl bg-primary px-6 pb-12 pt-7">
          <View className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10" />
          <View className="absolute -bottom-10 right-20 h-24 w-24 rounded-full bg-primary-fixed/15" />
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="h-2 w-2 rounded-full bg-primary-fixed" />
              <AppText variant="small" className="font-body-bold uppercase tracking-widest text-primary-fixed">
                Unand Hub Partner
              </AppText>
            </View>
            <View className="rounded-full bg-white/15 px-3 py-1">
              <AppText variant="small" className="text-on-primary">
                Mitra Resmi
              </AppText>
            </View>
          </View>
          <AppText variant="headline-bold" className="mt-3 text-2xl text-on-primary">
            Profil & Kemitraan
          </AppText>
          <AppText variant="small" className="mt-1 text-on-primary-container">
            Kelola data organisasi, pengajuan aktif, dan akun Anda.
          </AppText>
        </View>

        {/* Profile Card & Avatar overlap */}
        <View className="-mt-8 px-5">
          <Card className="items-center rounded-2xl bg-surface-container-lowest p-6 shadow-ambient">
            <View className="relative -mt-14 mb-3">
              <View className="rounded-full border-4 border-surface-container-lowest shadow-ambient">
                <Avatar uri={images.budi} label="Budi Santoso" size={96} />
              </View>
              <Pressable
                accessibilityLabel="Ganti foto profil"
                className="absolute bottom-0 right-0 h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-primary active:opacity-80"
              >
                <Icon name="camera-outline" size={18} color="#ffffff" />
              </Pressable>
            </View>

            <View className="flex-row items-center gap-1.5">
              <AppText variant="headline-bold" className="text-2xl">
                Budi Santoso
              </AppText>
              <Icon name="check-decagram" size={20} color="#006b2a" />
            </View>

            <AppText variant="label" className="mt-1 text-center text-on-surface-variant">
              Ketua · Kelompok Tani Lembah Anai
            </AppText>

            {/* Quick Stats Grid */}
            <View className="mt-6 flex-row w-full divide-x divide-outline-variant/20 rounded-xl bg-surface-container-low py-3.5">
              <View className="flex-1 items-center">
                <AppText variant="headline-bold" className="text-xl text-primary">
                  3
                </AppText>
                <AppText variant="small" className="mt-0.5 text-on-surface-variant">
                  Proyek
                </AppText>
              </View>
              <View className="flex-1 items-center">
                <AppText variant="headline-bold" className="text-xl text-primary">
                  12
                </AppText>
                <AppText variant="small" className="mt-0.5 text-on-surface-variant">
                  Logbook
                </AppText>
              </View>
              <View className="flex-1 items-center">
                <AppText variant="headline-bold" className="text-xl text-primary">
                  85%
                </AppText>
                <AppText variant="small" className="mt-0.5 text-on-surface-variant">
                  Lengkap
                </AppText>
              </View>
            </View>

            {/* Completion Bar */}
            <View className="mt-5 w-full rounded-xl border border-outline-variant/30 bg-green-50/70 p-4">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                  <Icon name="shield-check-outline" size={18} color="#006b2a" />
                  <AppText variant="body-bold" className="text-primary">
                    Kelengkapan Profil
                  </AppText>
                </View>
                <AppText variant="body-bold" className="text-primary">
                  85%
                </AppText>
              </View>
              <View className="mt-2.5 h-2 overflow-hidden rounded-full bg-green-200/50">
                <View className="h-full w-[85%] rounded-full bg-primary" />
              </View>
              <AppText variant="small" className="mt-2 text-on-surface-variant">
                Lengkapi tanggal lahir dan dokumen legalitas agar dapat mengajukan proposal baru.
              </AppText>
            </View>

            <Button variant="outline" className="mt-4 w-full border-primary/30">
              <AppText variant="body-bold" className="text-primary">
                Perbarui Informasi Profil
              </AppText>
            </Button>
          </Card>
        </View>

        {/* Grouped Menus */}
        <View className="mt-6 px-5 gap-6">
          {menuGroups.map((group) => (
            <View key={group.title}>
              <AppText variant="label" className="mb-2.5 px-1 font-body-bold uppercase tracking-wider text-on-surface-variant">
                {group.title}
              </AppText>
              <Card className="overflow-hidden rounded-2xl bg-surface-container-lowest shadow-ambient">
                {group.items.map((item, index) => (
                  <Pressable
                    key={item.title}
                    accessibilityRole="button"
                    accessibilityLabel={item.title}
                    onPress={item.onPress}
                    className={`min-h-[72px] flex-row items-center gap-4 px-4 py-3 active:bg-surface-container-low ${
                      index < group.items.length - 1 ? 'border-b border-outline-variant/20' : ''
                    }`}
                  >
                    <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/25">
                      <Icon name={item.icon} size={22} color="#006b2a" />
                    </View>
                    <View className="flex-1">
                      <AppText variant="body-bold">{item.title}</AppText>
                      <AppText variant="small" className="mt-0.5 leading-4 text-on-surface-variant">
                        {item.subtitle}
                      </AppText>
                    </View>
                    {item.badge ? (
                      <View className="rounded-full bg-primary-fixed/30 px-2.5 py-1">
                        <AppText variant="small" className="font-body-bold text-primary">
                          {item.badge}
                        </AppText>
                      </View>
                    ) : null}
                    <Icon name="chevron-right" size={20} color="#6e7a6d" />
                  </Pressable>
                ))}
              </Card>
            </View>
          ))}

          {/* Logout Action */}
          <Button
            variant="danger"
            className="mt-2 min-h-12 w-full flex-row items-center justify-center gap-2 rounded-xl"
            onPress={() => router.replace('/(auth)/sign-in')}
          >
            <Icon name="logout" size={20} color="#ffffff" />
            <AppText variant="body-bold" className="text-on-primary">
              Keluar dari Akun
            </AppText>
          </Button>
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
