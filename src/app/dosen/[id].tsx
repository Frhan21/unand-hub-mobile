import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { MockTag } from '@/features/post-login/components/mock-tag';
import { navigateBackFromLecturerDetail } from '@/features/post-login/model/lecturer-detail-navigation';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { WorkHeader } from '@/features/post-login/components/work-header';
import { lecturers } from '@/mocks/data';

export default function DosenDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { role } = useAuthSession();
  const lecturer = lecturers.find((item) => item.id === id);
  const handleBack = () => navigateBackFromLecturerDetail(router);

  if (!lecturer) {
    return (
      <SafeAreaContainer>
        <AppBar title="Detail Dosen" onBack={handleBack} />
        <ScreenScroll contentClassName="px-5">
          <WorkEmpty
            title="Dosen tidak ditemukan"
            description="Profil mungkin sudah tidak tersedia."
            icon="account-alert-outline"
            actionLabel="Kembali"
            onAction={handleBack}
          />
        </ScreenScroll>
      </SafeAreaContainer>
    );
  }

  return (
    <SafeAreaContainer>
      <AppBar title="Detail Dosen" onBack={handleBack} />
      <ScreenScroll contentClassName="pb-10">
        <WorkHeader title={lecturer.name} subtitle={`${lecturer.faculty} · ${lecturer.program}`} role={role} insetTop={false}>
          <View className="flex-row items-center gap-4">
            <View className="rounded-full border-2 border-white/40">
              <Avatar uri={lecturer.image ?? undefined} label={lecturer.name} size={72} />
            </View>
            <View className="flex-1">
              <AppText variant="small" className="font-body-bold uppercase tracking-wider text-white/60">
                Kepakaran
              </AppText>
              <AppText variant="small" className="mt-1 leading-5 text-white/85">
                {lecturer.expertise.join(' · ')}
              </AppText>
            </View>
          </View>
        </WorkHeader>

        <View className="px-5">
          {role === 'mitra' ? (
            <View className="mt-5 flex-row gap-3">
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push({ pathname: '/chat/[id]', params: { id: lecturer.id } })}
                className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-primary bg-surface-container-lowest active:opacity-75"
              >
                <Icon name="message-text-outline" color="#018737" />
                <AppText variant="body-bold" className="text-primary">
                  Konsultasi via Chat
                </AppText>
              </Pressable>
              <Button
                className="flex-1"
                onPress={() => router.push({ pathname: '/submission/new', params: { dosen: lecturer.id } })}
              >
                Ajukan Kolaborasi
              </Button>
            </View>
          ) : (
            <View className="mt-5 flex-row items-center gap-3 rounded-xl border border-outline-variant/50 bg-surface-container-low p-4">
              <Icon name="eye-outline" size={20} color="#506055" />
              <AppText variant="small" className="flex-1 leading-5">
                Profil ditampilkan read-only. Pengajuan kolaborasi hanya untuk peran Mitra.
              </AppText>
            </View>
          )}

          <Section icon="account-details-outline" title="Ringkasan Kepakaran">
            <AppText className="leading-6 text-on-surface-variant">
              {lecturer.bio} Berpengalaman mendampingi program pengabdian masyarakat dan kolaborasi lintas disiplin.
            </AppText>
          </Section>

          <Section icon="school-outline" title="Informasi Akademik">
            <View className="overflow-hidden rounded-2xl border border-outline-variant/70 bg-surface-container-lowest">
              <InfoRow title="Fakultas" value={lecturer.faculty} />
              <InfoRow title="Program Studi" value={lecturer.program} divider />
              <InfoRow title="Kepakaran Utama" value={lecturer.expertise.join(', ')} divider />
            </View>
          </Section>

          <Section
            icon="account-group-outline"
            title={
              <View className="flex-row items-center gap-3">
                <AppText variant="headline-bold" className="text-xl">
                  Riwayat Pengabdian
                </AppText>
                <MockTag label="Contoh data" />
              </View>
            }
          >
            <View className="gap-3">
              <History icon="compost" year="2024 · Padang Pariaman" title="Implementasi Biogas Skala Rumah Tangga" />
              <History icon="water-outline" year="2023 · Kabupaten Solok" title="Sistem Irigasi Tetes Pintar untuk Perkebunan" />
            </View>
          </Section>
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ComponentProps<typeof Icon>['name'];
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <View className="mt-7">
      <View className="mb-4 flex-row items-center gap-2">
        <View className="h-9 w-9 items-center justify-center rounded-lg bg-secondary-container">
          <Icon name={icon} color="#018737" size={20} />
        </View>
        {typeof title === 'string' ? (
          <AppText variant="headline-bold" className="text-xl">
            {title}
          </AppText>
        ) : (
          title
        )}
      </View>
      {children}
    </View>
  );
}

function InfoRow({ title, value, divider }: { title: string; value: string; divider?: boolean }) {
  return (
    <View className={`px-4 py-4 ${divider ? 'border-t border-outline-variant/60' : ''}`}>
      <AppText variant="small">{title}</AppText>
      <AppText variant="body-bold" className="mt-1">
        {value}
      </AppText>
    </View>
  );
}

function History({ icon, year, title }: { icon: React.ComponentProps<typeof Icon>['name']; year: string; title: string }) {
  return (
    <View className="flex-row gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
      <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary">
        <Icon name={icon} color="#ffffff" size={22} />
      </View>
      <View className="flex-1">
        <AppText variant="small" className="font-body-bold text-primary">
          {year}
        </AppText>
        <AppText variant="body-bold" className="mt-1 leading-5">
          {title}
        </AppText>
      </View>
    </View>
  );
}
