import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { StatusBadge } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { MockTag } from '@/features/post-login/components/mock-tag';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { canWriteLogbook } from '@/features/post-login/model/project-actions';
import { logbooks, projects } from '@/mocks/data';

/** Daftar logbook milik sebuah project. Route membawa params `project`
 * agar tidak ada asumsi single-project; tanpa params memakai project
 * pertama fixture sebagai fallback dev. */
export default function LogbookScreen() {
  const { project: projectId } = useLocalSearchParams<{ project?: string }>();
  const { role } = useAuthSession();
  // Tanpa param dipertahankan fallback fixture untuk pintu lama; ID yang
  // eksplisit tetapi tidak valid tidak boleh diam-diam membuka project lain.
  const project = projectId
    ? projects.find((item) => item.id === projectId)
    : projects[0];

  if (!project) {
    return (
      <SafeAreaContainer>
        <AppBar title="Logbook Pengabdian" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5">
          <WorkEmpty
            title="Project tidak ditemukan"
            description="Pilih project terlebih dahulu untuk melihat logbooknya."
            icon="clipboard-text-outline"
            actionLabel="Kembali"
            onAction={() => router.back()}
          />
        </ScreenScroll>
      </SafeAreaContainer>
    );
  }

  const writable = canWriteLogbook(project.status);
  const entries = logbooks.filter((item) => item.projectId === project.id);

  return (
    <SafeAreaContainer>
      <StatusBar style="dark" />
      <AppBar title="Logbook Pengabdian" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-10 pt-6">
        <View className="rounded-2xl bg-primary p-5">
          <View className="flex-row items-start justify-between gap-3">
            <AppText variant="small" className="font-body-bold uppercase tracking-wider text-on-primary-container">
              {role === 'dosen' ? 'Project bimbingan' : 'Project aktif Anda'}
            </AppText>
            <MockTag label="Contoh data" />
          </View>
          <AppText variant="headline-bold" className="mt-2 text-xl text-on-primary">
            {project.title}
          </AppText>
          <AppText variant="small" className="mt-2 leading-5 text-on-primary-container">
            Dokumentasikan kegiatan lapangan dan hasil pendampingan.
          </AppText>
        </View>

        <View className="my-6 flex-row items-center justify-between gap-3">
          <View className="flex-1">
            <AppText variant="headline-bold" className="text-xl">
              Catatan kegiatan
            </AppText>
            <AppText variant="small" className="mt-1">
              Terbaru ditampilkan lebih dulu
            </AppText>
          </View>
          {writable ? (
            <Button onPress={() => router.push({ pathname: '/logbook/new', params: { project: project.id } })}>
              Tambah
            </Button>
          ) : null}
        </View>

        {!writable ? (
          <View className="mb-5 flex-row items-center gap-3 rounded-xl border border-outline-variant/50 bg-surface-container-low p-4">
            <Icon name="eye-outline" size={20} color="#506055" />
            <AppText variant="small" className="flex-1 leading-5">
              Logbook hanya dapat ditambahkan saat project berstatus aktif.
            </AppText>
          </View>
        ) : null}

        {entries.length > 0 ? (
          <View className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
            {entries.map((item, index) => (
              <View
                key={item.id}
                className={`p-5 ${index < entries.length - 1 ? 'border-b border-outline-variant/60' : ''}`}
              >
                <View className="flex-row items-start gap-4">
                  <View className="h-11 w-11 items-center justify-center rounded-xl bg-secondary-container">
                    <Icon name="clipboard-text-outline" color="#018737" />
                  </View>
                  <View className="flex-1">
                    <View className="flex-row items-center justify-between gap-2">
                      <AppText variant="small" className="font-body-bold text-primary">
                        {item.by}
                      </AppText>
                      <StatusBadge status={item.status} label={item.label} />
                    </View>
                    <AppText variant="headline-bold" className="mt-1.5 text-lg">
                      {item.title}
                    </AppText>
                    <AppText variant="small" className="mt-2 leading-5">
                      {item.detail}
                    </AppText>
                    <View className="mt-4 gap-2">
                      <Meta icon="calendar-outline" text={item.date} />
                      <Meta icon="clock-outline" text={item.time} />
                      <Meta icon="map-marker-outline" text={item.place} />
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <WorkEmpty
            title="Belum ada logbook"
            description={writable ? 'Dokumentasikan kegiatan pertama Anda.' : 'Logbook akan tampil di sini.'}
            icon="clipboard-text-outline"
            actionLabel={writable ? 'Tambah Logbook' : undefined}
            onAction={writable ? () => router.push({ pathname: '/logbook/new', params: { project: project.id } }) : undefined}
          />
        )}
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Meta({ icon, text }: { icon: React.ComponentProps<typeof Icon>['name']; text: string }) {
  return (
    <View className="flex-row items-center gap-2">
      <Icon name={icon} size={16} color="#506055" />
      <AppText variant="small">{text}</AppText>
    </View>
  );
}
