import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { MockTag } from '@/features/post-login/components/mock-tag';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { WorkHeader } from '@/features/post-login/components/work-header';
import {
  calendarDayFromLabel,
  effectiveProjectStatus,
  projectActionsFor,
  type ProjectAction,
} from '@/features/post-login/model/project-actions';
import { logbooks, projects } from '@/mocks/data';

const weekDays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const calendarDays = Array.from({ length: 35 }, (_, index) => index - 1);

const STATUS_LABEL: Record<string, string> = {
  active: 'Aktif',
  completion_requested: 'Permintaan Penyelesaian',
  completed: 'Selesai',
  cancelled: 'Dibatalkan',
};

export default function ProjectDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { role } = useAuthSession();
  const project = projects.find((item) => item.id === id);

  const [completionBusy, setCompletionBusy] = useState(false);
  const [completionDone, setCompletionDone] = useState(false);

  if (!project) {
    return (
      <SafeAreaContainer>
        <AppBar title="Detail Project" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5">
          <WorkEmpty
            title="Project tidak ditemukan"
            description="Project mungkin sudah tidak tersedia."
            icon="briefcase-outline"
            actionLabel="Kembali"
            onAction={() => router.back()}
          />
        </ScreenScroll>
      </SafeAreaContainer>
    );
  }

  const visibleStatus = effectiveProjectStatus(role, project.status, completionDone);
  const actions: ProjectAction[] = projectActionsFor(role, visibleStatus);
  const projectLogbooks = logbooks.filter((entry) => entry.projectId === project.id);
  const loggedDays = projectLogbooks
    .map((entry) => calendarDayFromLabel(entry.date))
    .filter((day): day is number => day !== null);
  const highlightedDay = loggedDays[0];
  const highlightedEntry = projectLogbooks[0];

  const requestCompletion = () => {
    if (completionBusy || completionDone) return;
    setCompletionBusy(true);
    // Simulasi aksi pada fixture — integrasi API menyusul.
    setTimeout(() => {
      setCompletionBusy(false);
      setCompletionDone(true);
    }, 600);
  };

  return (
    <SafeAreaContainer>
      <AppBar title="Detail Project" onBack={() => router.back()} />
      <ScreenScroll contentClassName="pb-10">
        <WorkHeader title={project.title} subtitle={`${project.partner} · ${project.category}`} role={role} insetTop={false}>
          <View className="flex-row items-center gap-3">
            <View className="rounded-full bg-white px-3 py-1.5">
              <AppText variant="small" className="font-body-bold text-[11px] uppercase tracking-wider text-[#012A12]">
                {STATUS_LABEL[visibleStatus]}
              </AppText>
            </View>
            <MockTag label="Contoh data" />
          </View>
        </WorkHeader>

        <View className="px-5">
          <AppText variant="body-medium" className="mt-5 leading-6 text-on-surface-variant">
            {project.description}
          </AppText>

          <View className="mt-5 overflow-hidden rounded-2xl border border-outline-variant/70 bg-surface-container-lowest">
            <Meta icon="account-group-outline" label="Mitra" value={project.partner} />
            <Meta icon="account-tie-outline" label={role === 'dosen' ? 'Dosen Pendamping (Anda)' : 'Dosen Pendamping'} value={project.lecturer} divider />
            <Meta icon="chart-line" label="Progress" value={`${project.progress}%`} divider />
          </View>

          {visibleStatus === 'completion_requested' && role === 'mitra' ? (
            <View className="mt-5 flex-row gap-3 rounded-xl bg-tertiary/20 p-4">
              <Icon name="clock-outline" color="#746300" />
              <AppText variant="small" className="flex-1 leading-5">
                Permintaan penyelesaian telah diajukan. Menunggu tindak lanjut dosen pendamping.
              </AppText>
            </View>
          ) : null}

          {completionDone ? (
            <View className="mt-5 flex-row gap-3 rounded-xl bg-secondary-container p-4">
              <Icon name="check-circle-outline" color="#174D24" />
              <AppText variant="small" className="flex-1 leading-5 text-on-secondary-container">
                {role === 'mitra' ? 'Permintaan penyelesaian contoh tercatat — belum tersinkron ke server.' : 'Penyelesaian contoh tercatat — belum tersinkron ke server.'}
              </AppText>
            </View>
          ) : null}

          <View className="mt-6 flex-row items-center justify-between">
            <View>
              <AppText variant="headline-bold" className="text-xl">
                Kalender Logbook
              </AppText>
              <AppText variant="small" className="mt-1">
                Kalender contoh · Oktober
              </AppText>
            </View>
            <Pressable className="min-h-11 justify-center" onPress={() => router.push({ pathname: '/logbook', params: { project: project.id } })}>
              <AppText variant="label" className="font-body-bold text-primary">
                Lihat semua
              </AppText>
            </Pressable>
          </View>

          <View className="mt-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient p-4">
            <View className="flex-row">
              {weekDays.map((day) => (
                <AppText key={day} variant="small" className="flex-1 text-center font-body-bold">
                  {day}
                </AppText>
              ))}
            </View>
            <View className="mt-2 flex-row flex-wrap">
              {calendarDays.map((day, index) => (
                <View key={index} className="h-11 items-center justify-center" style={{ width: '14.2857%' }}>
                  {day > 0 && day <= 31 ? (
                    <View className={day === highlightedDay ? 'h-9 w-9 items-center justify-center rounded-full bg-primary' : 'h-9 w-9 items-center justify-center'}>
                      <AppText variant="small" className={day === highlightedDay ? 'font-body-bold text-on-primary' : 'text-on-surface'}>
                        {day}
                      </AppText>
                      {day !== highlightedDay && loggedDays.includes(day) ? (
                        <View className="absolute bottom-0.5 h-1.5 w-1.5 rounded-full bg-primary" />
                      ) : null}
                    </View>
                  ) : null}
                </View>
              ))}
            </View>
            {highlightedEntry ? (
              <View className="mt-3 flex-row items-center gap-2 rounded-xl bg-primary-fixed/15 p-3">
                <View className="h-2 w-2 rounded-full bg-primary" />
                <AppText variant="small" className="flex-1">
                  {highlightedEntry.date.replace(/^.*?,\s*/, '')} · {highlightedEntry.title} · {highlightedEntry.place}
                </AppText>
              </View>
            ) : null}
          </View>

          {actions.includes('add_logbook') ? (
            <Button className="mt-7" onPress={() => router.push({ pathname: '/logbook/new', params: { project: project.id } })}>
              Tambah Logbook
            </Button>
          ) : null}

          {actions.includes('request_completion') ? (
            <Button
              variant={completionDone ? 'outline' : 'primary'}
              className="mt-3"
              disabled={completionBusy || completionDone}
              onPress={requestCompletion}
            >
              {completionBusy ? <ActivityIndicator size="small" color="#018737" /> : completionDone ? 'Penyelesaian Diajukan' : 'Ajukan Penyelesaian'}
            </Button>
          ) : null}

          {actions.includes('complete_project') ? (
            <Button
              className="mt-3"
              disabled={completionBusy || completionDone}
              onPress={requestCompletion}
            >
              {completionBusy ? <ActivityIndicator size="small" color="#ffffff" /> : completionDone ? 'Penyelesaian Diproses' : role === 'dosen' && project.status === 'completion_requested' ? 'Tindak Lanjuti & Selesaikan' : 'Selesaikan Project'}
            </Button>
          ) : null}

          {actions.length === 0 ? (
            <View className="mt-7 flex-row items-center gap-3 rounded-xl border border-outline-variant/50 bg-surface-container-low p-4">
              <Icon name="eye-outline" size={20} color="#506055" />
              <AppText variant="small" className="flex-1 leading-5">
                {visibleStatus === 'completion_requested'
                  ? 'Project menunggu tindak lanjut dosen — tidak ada aksi penyelesaian yang tersedia.'
                  : 'Project sudah ditutup — hanya dapat dilihat.'}
              </AppText>
            </View>
          ) : null}
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Meta({ icon, label, value, divider }: { icon: React.ComponentProps<typeof Icon>['name']; label: string; value: string; divider?: boolean }) {
  return (
    <View className={`flex-row items-center gap-3 px-4 py-4 ${divider ? 'border-t border-outline-variant/60' : ''}`}>
      <Icon name={icon} color="#018737" />
      <View className="flex-1">
        <AppText variant="small">{label}</AppText>
        <AppText variant="body-bold" className="mt-0.5">
          {value}
        </AppText>
      </View>
    </View>
  );
}
