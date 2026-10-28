import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState, type ComponentProps } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { WorkHeader } from '@/features/post-login/components/work-header';
import { missingProfileFields, profileFieldLabel, profileQuickLinks, type ProfileField } from '@/features/post-login/model/profile';

/**
 * Profil kerja dari sesi: nama, kontak, dan role berasal dari `/auth/me` —
 * tidak ada lagi nama/avatar hardcode. Kelengkapan Mitra memakai daftar
 * field kanonik (bukan persentase); informasi akademik Dosen hanya
 * public-safe dan jujur saat data belum tersedia dari server.
 */
export default function ProfileScreen() {
  const { role, user, signOut } = useAuthSession();
  const [signingOut, setSigningOut] = useState(false);

  const name = user?.name ?? 'Pengguna';
  const email = user?.email?.trim() || null;
  const phone = user?.phone_number?.trim() || null;

  const profileValues: Partial<Record<ProfileField, string>> = {
    name: user?.name,
    phone_number: phone ?? undefined,
    email: email ?? undefined,
  };
  const missing = missingProfileFields(role, profileValues);
  const quickLinks = profileQuickLinks(role);

  const subtitle =
    role === 'dosen'
      ? 'Informasi akademik menyusul dari server.'
      : 'Lengkapi profil untuk memperkenalkan lembaga Anda.';

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      // Logout tetap lewat session service; kondisi lokal dibersihkan
      // meski request server gagal, lalu kembali ke sign-in.
      await signOut();
    } finally {
      router.replace('/(auth)/sign-in');
    }
  };

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />

      <WorkHeader title={name} subtitle={subtitle} role={role}>
        <View className="flex-row items-center gap-3.5">
          <View className="rounded-full border-2 border-white/50">
            <Avatar label={name} size={56} />
          </View>
          <View className="min-w-0 flex-1 gap-1">
            {email ? (
              <View className="flex-row items-center gap-2">
                <Icon name="email-outline" size={15} color="#ffffffb3" />
                <AppText variant="small" className="flex-1 text-white/80" numberOfLines={1}>
                  {email}
                </AppText>
              </View>
            ) : null}
            {phone ? (
              <View className="flex-row items-center gap-2">
                <Icon name="phone-outline" size={15} color="#ffffffb3" />
                <AppText variant="small" className="flex-1 text-white/80" numberOfLines={1}>
                  {phone}
                </AppText>
              </View>
            ) : null}
            {!email && !phone ? (
              <AppText variant="small" className="text-white/60">
                Kontak belum tersedia dari server.
              </AppText>
            ) : null}
          </View>
        </View>

        <Button className="mt-4 bg-white" onPress={() => router.push('/profile/edit')}>
          <AppText variant="body-bold" className="text-primary">
            Perbarui profil
          </AppText>
        </Button>
      </WorkHeader>

      <ScreenScroll contentClassName="px-5 pb-32 pt-6">
        {/* Kelengkapan kanonik (Mitra) / informasi akademik (Dosen). */}
        {role === 'mitra' ? (
          <View className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
            <View className="flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-primary-fixed/25">
                <Icon name={missing.length > 0 ? 'shield-alert-outline' : 'shield-check-outline'} size={22} color="#018737" />
              </View>
              <View className="flex-1">
                <AppText variant="body-bold">Kelengkapan profil</AppText>
                <AppText variant="small" className="mt-1 leading-5">
                  {missing.length > 0
                    ? 'Data berikut membantu dosen mengenali lembaga Anda.'
                    : 'Seluruh data kanonik profil sudah terisi.'}
                </AppText>
              </View>
            </View>
            {missing.length > 0 ? (
              <View className="mt-3 flex-row flex-wrap gap-2">
                {missing.map((field) => (
                  <View key={field} className="rounded-full border border-dashed border-outline bg-surface-container-low px-3 py-1.5">
                    <AppText variant="small" className="text-on-surface-variant">
                      {profileFieldLabel(field)}
                    </AppText>
                  </View>
                ))}
              </View>
            ) : null}
          </View>
        ) : (
          <View className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
            <View className="flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-primary-fixed/25">
                <Icon name="school-outline" size={22} color="#018737" />
              </View>
              <View className="flex-1">
                <AppText variant="body-bold">Informasi akademik</AppText>
                <AppText variant="small" className="mt-1 leading-5">
                  Fakultas, program studi, dan kepakaran akan tampil setelah profil server terhubung.
                </AppText>
              </View>
            </View>
          </View>
        )}

        {/* Aktivitas dan informasi — semua entri menunjuk route nyata. */}
        <View className="mt-7">
          <AppText variant="headline-bold" className="mb-3 text-lg">
            Aktivitas dan informasi
          </AppText>
          <View className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
            {quickLinks.map((link, index) => (
              <MenuRow
                key={link.href}
                icon={link.href === '/project' ? 'briefcase-outline' : 'clipboard-text-outline'}
                title={link.label}
                subtitle={
                  link.href === '/project'
                    ? role === 'dosen'
                      ? 'Pantau project dan logbook peserta'
                      : 'Project aktif dan riwayat kolaborasi'
                    : role === 'dosen'
                      ? 'Pengajuan yang menunggu keputusan Anda'
                      : 'Pantau pengajuan dan tanggapan dosen'
                }
                last={index === quickLinks.length - 1}
                onPress={() => router.push(link.href)}
              />
            ))}
          </View>
        </View>

        <View className="mt-7">
          <AppText variant="headline-bold" className="mb-3 text-lg">
            Lainnya
          </AppText>
          <View className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
            <MenuRow
              icon="cog-outline"
              title="Pengaturan dan keamanan"
              subtitle="Preferensi, dukungan, dan keluar dari akun"
              last
              onPress={() => router.push('/settings')}
            />
          </View>
        </View>

        <Button
          variant="danger"
          className="mt-7"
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
      </ScreenScroll>
    </View>
  );
}

function MenuRow({
  icon,
  title,
  subtitle,
  onPress,
  last,
}: {
  icon: ComponentProps<typeof Icon>['name'];
  title: string;
  subtitle: string;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={`min-h-[76px] flex-row items-center gap-4 px-4 py-3 active:bg-surface-container-low ${last ? '' : 'border-b border-outline-variant/20'}`}
    >
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/20">
        <Icon name={icon} size={22} color="#018737" />
      </View>
      <View className="flex-1">
        <AppText variant="body-bold">{title}</AppText>
        <AppText variant="small" className="mt-1 leading-4">
          {subtitle}
        </AppText>
      </View>
      <Icon name="chevron-right" size={20} color="#718076" />
    </Pressable>
  );
}
