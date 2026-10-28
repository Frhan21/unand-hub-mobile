import { Link, router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { StatusBadge } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { projects } from '@/mocks/data';

const STATUS_LABEL: Record<string, string> = {
  active: 'Aktif',
  completion_requested: 'Permintaan Penyelesaian',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
};

export default function ProjectListScreen() {
  const { role } = useAuthSession();
  const isDosen = role === 'dosen';
  const activeCount = projects.filter((item) => item.status === 'active').length;
  const doneCount = projects.filter((item) => item.status === 'completed').length;

  return (
    <SafeAreaContainer>
      <AppBar title={isDosen ? 'Project Bimbingan' : 'Project Kolaborasi'} onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-10 pt-6">
        {isDosen ? (
          <View className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-5 shadow-ambient">
            <AppText variant="small" className="font-body-bold uppercase tracking-wider text-primary">
              Work queue
            </AppText>
            <AppText variant="headline-bold" className="mt-2 text-xl leading-6">
              Pantau project bimbingan dan tindak lanjuti permintaan penyelesaian.
            </AppText>
          </View>
        ) : (
          <View className="rounded-2xl bg-primary p-5">
            <AppText variant="small" className="font-body-bold uppercase tracking-wider text-on-primary-container">
              Kolaborasi Anda
            </AppText>
            <AppText variant="headline-bold" className="mt-2 text-xl leading-6 text-on-primary">
              Wujudkan solusi bersama dosen Unand.
            </AppText>
            <View className="mt-4 self-start">
              <Link href="/dosen" asChild>
                <Button className="bg-white" onPress={() => router.push('/dosen')}>
                  <AppText variant="body-bold" className="text-primary">
                    Temukan Dosen
                  </AppText>
                </Button>
              </Link>
            </View>
          </View>
        )}

        <View className="mt-6 flex-row gap-3">
          <Stat icon="sync" value={activeCount} label="Aktif" color="#018737" />
          <Stat icon="check-circle-outline" value={doneCount} label="Selesai" color="#6b7280" />
        </View>

        <AppText variant="headline-bold" className="mb-4 mt-8 text-xl">
          {isDosen ? 'Project Bimbingan' : 'Project Berjalan'}
        </AppText>
        <View className="gap-4">
          {projects.map((item) => (
            <Link key={item.id} href={{ pathname: '/project/[id]', params: { id: item.id } }} asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Buka project ${item.title}`}
                className="rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-5 shadow-ambient active:opacity-80"
              >
                <View className="flex-row items-start justify-between gap-3">
                  <View className="flex-1">
                    <StatusBadge status={item.status} label={STATUS_LABEL[item.status]} />
                    <AppText variant="headline-bold" className="mt-3 text-lg">
                      {item.title}
                    </AppText>
                    <AppText variant="small" className="mt-1">
                      {isDosen ? `Mitra: ${item.partner}` : item.partner}
                    </AppText>
                  </View>
                  <Icon name="chevron-right" />
                </View>
                {item.status === 'active' || item.status === 'completion_requested' ? (
                  <>
                    <View className="mt-4 flex-row justify-between">
                      <AppText variant="small">Progress</AppText>
                      <AppText variant="body-bold" className="text-primary">
                        {item.progress}%
                      </AppText>
                    </View>
                    <View className="mt-2 h-2 overflow-hidden rounded-full bg-secondary-container">
                      <View className="h-full rounded-full bg-primary" style={{ width: `${item.progress}%` }} />
                    </View>
                  </>
                ) : null}
              </Pressable>
            </Link>
          ))}
        </View>

        {projects.length === 0 ? (
          <WorkEmpty
            title="Belum ada project"
            description={isDosen ? 'Project bimbingan akan tampil di sini.' : 'Mulai dari menemukan dosen untuk mengajukan pengabdian.'}
            icon="briefcase-outline"
            actionLabel={isDosen ? undefined : 'Temukan Dosen'}
            onAction={isDosen ? undefined : () => router.push('/dosen')}
          />
        ) : null}
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Stat({ icon, value, label, color }: { icon: React.ComponentProps<typeof Icon>['name']; value: number; label: string; color: string }) {
  return (
    <View className="flex-1 rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
      <Icon name={icon} color={color} />
      <AppText variant="headline-bold" className="mt-3 text-3xl">
        {value}
      </AppText>
      <AppText variant="small">{label}</AppText>
    </View>
  );
}
