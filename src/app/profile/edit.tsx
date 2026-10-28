import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthField } from '@/features/auth/components/auth-field';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { profileFieldSpecs, type ProfileField } from '@/features/post-login/model/profile';

type ProfileValues = Record<ProfileField, string>;

/**
 * Form edit dari data sesi. `phone_number` read-only (identitas masuk OTP)
 * dan informasi akademik Dosen read-only sesuai kontrak. Penyimpanan masih
 * simulated sampai API profil terverifikasi — banner menyatakannya jujur;
 * jalur loading/error/success sudah dipersiapkan untuk integrasi.
 */
export default function EditProfileScreen() {
  const { role, user } = useAuthSession();
  const specs = useMemo(() => profileFieldSpecs(role), [role]);

  const initial = useMemo<ProfileValues>(
    () => ({
      name: user?.name ?? '',
      phone_number: user?.phone_number ?? '',
      email: user?.email ?? '',
      agency_name: '',
      position: '',
      address: '',
      faculty: '',
      study_program: '',
      expertise: '',
    }),
    [user],
  );

  const [values, setValues] = useState<ProfileValues>(initial);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const settled = useRef(false);

  const setField = (field: ProfileField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setDirty(true);
    setSaved(false);
  };

  const canSave = dirty && !saving && values.name.trim().length > 0;

  const save = async () => {
    if (settled.current || !canSave) return;
    settled.current = true;
    setSaving(true);
    setError(null);
    try {
      // Simulasi penyimpanan — endpoint profil belum tersedia; saat aktif,
      // panggilan API menggantikan delay ini tanpa mengubah state di sini.
      await new Promise((resolve) => setTimeout(resolve, 700));
      setSaved(true);
      setDirty(false);
    } catch {
      setError('Penyimpanan gagal. Periksa koneksi lalu coba lagi.');
    } finally {
      setSaving(false);
      settled.current = false;
    }
  };

  return (
    <SafeAreaContainer>
      <View className="flex-1 bg-background">
        <AppBar title="Perbarui Profil" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5 pb-10 pt-5" keyboardDismissMode="on-drag">
          <AppText variant="headline-bold" className="text-2xl">
            {role === 'mitra' ? 'Informasi lembaga' : 'Informasi dosen'}
          </AppText>
          <AppText className="mt-2 leading-6 text-on-surface-variant">
            {role === 'mitra'
              ? 'Perbarui data pribadi dan lembaga agar pengajuan Anda lebih meyakinkan.'
              : 'Kepakaran dapat diperbarui; informasi akademik ditetapkan LPPM.'}
          </AppText>

          {saved ? (
            <View accessibilityLiveRegion="polite" className="mt-5 rounded-2xl bg-secondary-container p-4">
              <AppText variant="body-bold" className="text-primary">
                Perubahan tersimpan di contoh ini — belum terkirim ke server.
              </AppText>
            </View>
          ) : null}

          {error ? (
            <View accessibilityLiveRegion="polite" className="mt-5 rounded-2xl bg-error-container p-4">
              <AppText variant="body-bold" className="text-error-on-container">
                {error}
              </AppText>
            </View>
          ) : null}

          <View className="mt-6 gap-5">
            {specs.map((spec) => (
              <AuthField
                key={spec.field}
                label={spec.label}
                icon={spec.editable ? 'pencil-outline' : 'lock-outline'}
                value={values[spec.field]}
                onChangeText={(value) => setField(spec.field, value)}
                editable={spec.editable}
                hint={spec.reason}
                error={spec.field === 'name' && dirty && !values.name.trim() ? 'Nama tidak boleh kosong' : null}
                multiline={spec.field === 'expertise' || spec.field === 'address'}
                scrollEnabled={false}
                inputClassName={spec.field === 'expertise' ? 'min-h-24' : undefined}
                autoCapitalize="none"
              />
            ))}
          </View>

          {role === 'mitra' ? (
            <View className="mt-6 rounded-2xl border border-outline-variant/30 bg-surface-container-low p-4">
              <AppText variant="body-bold">Foto dan dokumen legalitas</AppText>
              <AppText variant="small" className="mt-1 leading-5">
                Unggah foto profil, SK, dan SIUP tetap nonaktif sampai kontrak berkas aktif. Saat aktif, hanya
                metadata publik berkas yang ditampilkan di aplikasi — lokasi berkas asli tidak pernah ditampilkan
                atau dicatat di log.
              </AppText>
            </View>
          ) : null}

          <Button className="mt-7" disabled={!canSave} onPress={save} accessibilityLabel="Simpan perubahan">
            {saving ? (
              <View className="flex-row items-center gap-2">
                <ActivityIndicator size="small" color="#ffffff" />
                <AppText variant="body-bold" className="text-on-primary">
                  Menyimpan…
                </AppText>
              </View>
            ) : (
              'Simpan perubahan'
            )}
          </Button>
          <AppText variant="small" className="mt-3 text-center">
            Perubahan masih contoh alur — penyimpanan ke server menyusul saat integrasi profil aktif.
          </AppText>
        </ScreenScroll>
      </View>
    </SafeAreaContainer>
  );
}
