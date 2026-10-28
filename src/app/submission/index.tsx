import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { Button } from '@/components/ui/button';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { MockTag } from '@/features/post-login/components/mock-tag';
import { PriorityCard } from '@/features/post-login/components/priority-card';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { submissions, lecturers } from '@/mocks/data';

/**
 * Daftar pengajuan berbasis role. Baseline list/detail masih blocked, jadi
 * item diperlakukan sebagai fixture presentasi: tanpa timestamp, urutan,
 * enum status, atau klaim sinkronisasi API. `audience` hanya membatasi
 * fixture yang terlihat pada demo role — bukan authorization produksi.
 */
export default function SubmissionListScreen() {
  const { role } = useAuthSession();
  const isDosen = role === 'dosen';
  const scoped = submissions.filter((item) => item.audience === 'both' || item.audience === role);

  return (
    <SafeAreaContainer edges={['top']}>
      <StatusBar style="dark" />
      <AppBar title={isDosen ? 'Tinjau Pengajuan' : 'Pengajuan Saya'} onBack={() => router.back()} />

      <ScreenScroll contentClassName="px-5 pb-10 pt-5">
        <MockTag className="mb-4" label="Contoh data · baseline API blocked" />

        {scoped.length > 0 ? (
          <View className="gap-3">
            {scoped.map((item) => {
              const lecturerName = lecturers.find((entry) => entry.id === item.lecturerId)?.name ?? 'Dosen tujuan';
              return (
                <PriorityCard
                  key={item.id}
                  icon={isDosen ? 'clipboard-text-outline' : 'file-document-outline'}
                  label={isDosen ? 'Pengajuan fixture' : 'Pengajuan Anda (fixture)'}
                  title={item.title}
                  meta={isDosen ? `Dari ${item.partner}` : `Dosen tujuan: ${lecturerName}`}
                  href={`/submission/${item.id}`}
                />
              );
            })}
          </View>
        ) : (
          <WorkEmpty
            title="Belum ada pengajuan"
            description={isDosen ? 'Fixture tinjauan akan tampil di sini.' : 'Pengajuan fixture Anda akan tampil di sini.'}
            icon="file-document-outline"
          />
        )}

        {!isDosen ? (
          <Button className="mt-6" size="lg" onPress={() => router.push('/submission/new')}>
            Ajukan Pengabdian
          </Button>
        ) : null}
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
