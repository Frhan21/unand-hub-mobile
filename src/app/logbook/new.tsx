import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthField } from '@/features/auth/components/auth-field';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { canWriteLogbook, type ProjectStatus } from '@/features/post-login/model/project-actions';
import { isValidLogbookDate, isValidLogbookTime } from '@/features/post-login/model/logbook-form';
import { projects } from '@/mocks/data';

/** Form logbook hanya untuk project aktif (gate status sesuai matrix).
 * Tanggal/waktu mengikuti format kontrak YYYY-MM-DD & HH:mm; unggah gambar
 * (image-only, maksimal 5) menyusul saat integrasi file aktif. */
export default function NewLogbookScreen() {
  const { project: projectId } = useLocalSearchParams<{ project?: string }>();
  const project = projects.find((item) => item.id === projectId);

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [place, setPlace] = useState('');
  const [detail, setDetail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const settled = useRef(false);

  if (!project) {
    return (
      <SafeAreaContainer>
        <AppBar title="Tambah Logbook" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5">
          <WorkEmpty
            title="Project tidak ditemukan"
            description="Buka logbook dari halaman project yang aktif."
            icon="clipboard-text-outline"
            actionLabel="Kembali"
            onAction={() => router.back()}
          />
        </ScreenScroll>
      </SafeAreaContainer>
    );
  }

  if (!canWriteLogbook(project.status as ProjectStatus)) {
    return (
      <SafeAreaContainer>
        <AppBar title="Tambah Logbook" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5">
          <WorkEmpty
            title="Project tidak aktif"
            description={`Logbook hanya dapat ditambahkan saat project berstatus aktif. Status saat ini: ${project.status.replace('_', ' ')}.`}
            icon="lock-outline"
            actionLabel="Kembali ke project"
            onAction={() => router.back()}
          />
        </ScreenScroll>
      </SafeAreaContainer>
    );
  }

  const dateValid = isValidLogbookDate(date.trim());
  const timeValid = isValidLogbookTime(time.trim());
  const canSubmit = Boolean(title.trim() && dateValid && timeValid && detail.trim()) && !submitting;

  const submit = () => {
    if (settled.current || !canSubmit) return;
    settled.current = true;
    setSubmitting(true);
    // Simulasi penyimpanan fixture — integrasi logbook menyusul.
    setTimeout(() => router.replace({ pathname: '/logbook', params: { project: project.id } }), 700);
  };

  return (
    <SafeAreaContainer>
      <AppBar title="Tambah Logbook" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-10 pt-6" keyboardDismissMode="on-drag">
        <View className="rounded-2xl bg-primary p-5">
          <AppText variant="small" className="font-body-bold uppercase tracking-wider text-on-primary-container">
            Project
          </AppText>
          <AppText variant="headline-bold" className="mt-1.5 text-xl leading-6 text-on-primary">
            {project.title}
          </AppText>
        </View>

        <AuthField
          label="Judul kegiatan"
          icon="clipboard-text-outline"
          value={title}
          onChangeText={setTitle}
          placeholder="Contoh: Survei lokasi"
          containerClassName="mb-5 mt-6"
        />

        <View className="mb-5 flex-row gap-3">
          <View className="flex-1">
            <AuthField
              label="Tanggal"
              icon="calendar-outline"
              value={date}
              onChangeText={setDate}
              placeholder="YYYY-MM-DD"
              keyboardType="numbers-and-punctuation"
              autoCapitalize="none"
              error={date && !dateValid ? 'Gunakan format YYYY-MM-DD' : null}
            />
          </View>
          <View className="flex-1">
            <AuthField
              label="Waktu"
              icon="clock-outline"
              value={time}
              onChangeText={setTime}
              placeholder="HH:mm"
              keyboardType="numbers-and-punctuation"
              autoCapitalize="none"
              error={time && !timeValid ? 'Gunakan format HH:mm' : null}
            />
          </View>
        </View>

        <AuthField
          label="Lokasi"
          icon="map-marker-outline"
          value={place}
          onChangeText={setPlace}
          placeholder="Lokasi kegiatan"
          containerClassName="mb-5"
        />

        <AuthField
          label="Detail kegiatan"
          icon="text-long"
          value={detail}
          onChangeText={setDetail}
          multiline
          placeholder="Jelaskan kegiatan, hasil, dan tindak lanjut…"
          containerClassName="mb-5"
          inputClassName="min-h-36"
        />

        <View className="mb-5">
          <AppText variant="body-bold" className="mb-2 text-sm">
            Lampiran (maks. 5)
          </AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: true }}
            disabled
            className="min-h-24 items-center justify-center rounded-xl border border-dashed border-outline bg-surface-container-low/40 opacity-70"
          >
            <View className="items-center">
              <AppText className="text-[26px] text-on-surface-variant">＋</AppText>
              <AppText variant="body-bold" className="mt-1 text-on-surface-variant">
                Tambah foto
              </AppText>
            </View>
          </Pressable>
          <AppText variant="small" className="mt-2">
            Hanya gambar (image/*), maksimal 5 berkas. Unggah menyusul saat integrasi berkas aktif.
          </AppText>
        </View>

        <Button size="lg" disabled={!canSubmit} onPress={submit} accessibilityLabel="Simpan logbook">
          {submitting ? (
            <View className="flex-row items-center gap-2">
              <ActivityIndicator size="small" color="#ffffff" />
              <AppText variant="body-bold" className="text-on-primary">
                Menyimpan…
              </AppText>
            </View>
          ) : (
            'Simpan Logbook'
          )}
        </Button>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
