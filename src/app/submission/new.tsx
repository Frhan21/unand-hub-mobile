import { Link, router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthField } from '@/features/auth/components/auth-field';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { lecturers } from '@/mocks/data';

/** Form pengajuan Mitra. Integrasi API menunggu SUBMISSION-01 — submit saat
 * ini mensimulasikan pengiriman pada fixture dan menyatakannya jujur. */
export default function NewSubmissionScreen() {
  const { role } = useAuthSession();
  const { dosen } = useLocalSearchParams<{ dosen?: string }>();
  const lecturer = dosen ? lecturers.find((item) => item.id === dosen) : undefined;

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const settled = useRef(false);

  if (role === 'dosen') {
    return (
      <SafeAreaContainer>
        <AppBar title="Ajukan Pengabdian" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5">
          <WorkEmpty
            title="Khusus untuk Mitra"
            description="Pengajuan pengabdian hanya dapat dibuat oleh akun Mitra. Dosen dapat meninjau pengajuan yang masuk."
            icon="shield-account-outline"
            actionLabel="Buka antrian tinjauan"
            onAction={() => router.replace('/submission')}
          />
        </ScreenScroll>
      </SafeAreaContainer>
    );
  }

  if (dosen && !lecturer) {
    return (
      <SafeAreaContainer>
        <AppBar title="Ajukan Pengabdian" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5">
          <WorkEmpty
            title="Dosen tujuan tidak dikenali"
            description="Pilih dosen dari direktori untuk memulai pengajuan."
            icon="account-search-outline"
            actionLabel="Buka direktori dosen"
            onAction={() => router.replace('/dosen')}
          />
        </ScreenScroll>
      </SafeAreaContainer>
    );
  }

  const canSubmit = Boolean(lecturer && title.trim() && location.trim() && description.trim()) && !submitting;

  const submit = () => {
    if (settled.current || !canSubmit) return;
    settled.current = true;
    setSubmitting(true);
    // Simulasi pengiriman — submission API masih blocked (SUBMISSION-01).
    setTimeout(() => router.replace('/submission'), 700);
  };

  return (
    <SafeAreaContainer>
      <AppBar title="Ajukan Pengabdian" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8 pt-6" keyboardDismissMode="on-drag">
        {lecturer ? (
          <View className="mb-7 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
            <View className="flex-row items-center gap-3">
              <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <Icon name="account-tie-outline" color="#ffffff" size={24} />
              </View>
              <View className="flex-1">
                <AppText variant="small">Dosen tujuan</AppText>
                <AppText variant="body-bold" className="mt-1">
                  {lecturer.name}
                </AppText>
                <AppText variant="small" className="mt-0.5" numberOfLines={1}>
                  {lecturer.program} · {lecturer.faculty}
                </AppText>
              </View>
            </View>
            <Link href={{ pathname: '/chat/[id]', params: { id: lecturer.id } }} asChild>
              <Pressable className="mt-4 min-h-11 flex-row items-center justify-center gap-2 rounded-xl bg-secondary-container active:opacity-80">
                <Icon name="message-text-outline" color="#018737" size={19} />
                <AppText variant="body-bold" className="text-primary">
                  Konsultasi via chat dulu
                </AppText>
              </Pressable>
            </Link>
          </View>
        ) : (
          <Link href="/dosen" asChild>
            <Pressable className="mb-7 flex-row items-center gap-3 rounded-2xl border border-dashed border-outline bg-surface-container-low/60 p-4 active:opacity-80">
              <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary-fixed/40">
                <Icon name="account-search-outline" size={24} color="#018737" />
              </View>
              <View className="flex-1">
                <AppText variant="body-bold">Belum memilih dosen</AppText>
                <AppText variant="small" className="mt-0.5">
                  Pilih dosen dari direktori sebagai tujuan pengajuan.
                </AppText>
              </View>
              <Icon name="chevron-right" size={22} color="#506055" />
            </Pressable>
          </Link>
        )}

        <AuthField
          label="Judul pengajuan"
          icon="text-box-outline"
          value={title}
          onChangeText={setTitle}
          placeholder="Contoh: Sistem irigasi hemat air"
          containerClassName="mb-5"
        />
        <AuthField
          label="Lokasi kegiatan"
          icon="map-marker-outline"
          value={location}
          onChangeText={setLocation}
          placeholder="Kabupaten atau kota"
          containerClassName="mb-5"
        />
        <AuthField
          label="Deskripsi permasalahan"
          icon="text-long"
          value={description}
          onChangeText={setDescription}
          multiline
          scrollEnabled={false}
          placeholder="Jelaskan kondisi, kebutuhan, dan dampak yang diharapkan…"
          containerClassName="mb-5"
          inputClassName="min-h-36"
        />

        <View className="mb-5">
          <AppText variant="body-bold" className="mb-2 text-sm">
            Lampiran
          </AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: true }}
            disabled
            className="min-h-24 items-center justify-center rounded-xl border border-dashed border-outline bg-surface-container-low/40 opacity-70"
          >
            <Icon name="cloud-upload-outline" color="#718076" size={28} />
            <AppText variant="body-bold" className="mt-2 text-on-surface-variant">
              Unggah dokumen
            </AppText>
          </Pressable>
          <AppText variant="small" className="mt-2">
            Batas maksimal 3 file, masing-masing 20 MB. Unggah berkas menyusul saat integrasi pengajuan aktif.
          </AppText>
        </View>

        <View className="mb-6 flex-row gap-3 rounded-xl bg-tertiary/20 p-4">
          <Icon name="information-outline" color="#746300" />
          <AppText variant="small" className="flex-1 leading-5">
            Layar ini masih contoh alur — pengajuan belum terkirim ke server sampai integrasi aktif.
          </AppText>
        </View>

        <Button size="lg" disabled={!canSubmit} onPress={submit} accessibilityLabel="Kirim pengajuan">
          {submitting ? (
            <View className="flex-row items-center gap-2">
              <ActivityIndicator size="small" color="#ffffff" />
              <AppText variant="body-bold" className="text-on-primary">
                Mengirim…
              </AppText>
            </View>
          ) : (
            'Kirim pengajuan'
          )}
        </Button>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
