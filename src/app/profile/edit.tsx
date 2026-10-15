import { router } from "expo-router";
import { useMemo, useState } from "react";
import { TextInput, View } from "react-native";

import { AppBar } from "@/components/ui/app-bar";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { useMockRole } from "@/lib/mock-session";

const profiles = {
  mitra: [
    ["Nama lengkap", "Budi Santoso"],
    ["Nomor WhatsApp", "+62 812 3456 7890"],
    ["Email", "budi@lembahanai.id"],
    ["Institusi", "Kelompok Tani Lembah Anai"],
    ["Jabatan", "Ketua"],
    ["Posisi", "Koordinator Kemitraan"],
    ["Asal daerah", "Tanah Datar, Sumatera Barat"],
    ["Jenis kelamin", "Laki-laki"],
    ["Tanggal lahir", "12 Mei 1988"],
  ],
  dosen: [
    ["Nama dan gelar", "Dr. Budi Santoso, M.Kom."],
    ["NIP", "198205152008121002"],
    ["Fakultas", "Fakultas Teknologi Informasi"],
    ["Program studi", "Sistem Informasi"],
    ["Kepakaran", "Sistem Informasi, Tata Kelola TI, Transformasi Digital"],
  ],
} as const;

export default function EditProfileScreen() {
  const role = useMockRole();
  const initial = useMemo(() => Object.fromEntries(profiles[role]), [role]);
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [saved, setSaved] = useState(false);

  return (
    <SafeAreaContainer>
      <View className="flex-1 bg-background">
        <AppBar title="Perbarui Profil" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5 pb-8 pt-4" keyboardDismissMode="on-drag">
          <AppText variant="headline-bold" className="text-2xl">Informasi {role === "mitra" ? "mitra" : "akademik"}</AppText>
          <AppText className="mt-2 leading-6 text-on-surface-variant">
            Form ini masih mock. Endpoint profil dan upload foto belum tersedia.
          </AppText>

          {saved ? (
            <View className="mt-5 rounded-2xl bg-primary-fixed/20 p-4">
              <AppText variant="body-bold" className="text-primary">Perubahan mock berhasil disimpan.</AppText>
            </View>
          ) : null}

          <View className="mt-6 gap-4">
            {profiles[role].map(([label]) => (
              <View key={label} className="gap-2">
                <AppText variant="body-bold" className="text-sm">{label}</AppText>
                <TextInput
                  accessibilityLabel={label}
                  value={values[label]}
                  multiline={label === "Kepakaran"}
                  scrollEnabled={label !== "Kepakaran"}
                  textAlignVertical={label === "Kepakaran" ? "top" : "center"}
                  className={label === "Kepakaran" ? "min-h-28 rounded-md border border-outline-variant/50 bg-white px-4 py-4 font-body text-base leading-6 text-on-surface" : "h-14 rounded-md border border-outline-variant/50 bg-white px-4 font-body text-base text-on-surface"}
                  onChangeText={(value) => { setSaved(false); setValues((current) => ({ ...current, [label]: value })); }}
                />
              </View>
            ))}
          </View>

          {role === "mitra" ? (
            <View className="mt-5 rounded-2xl border border-outline-variant/30 bg-surface-container-low p-4">
              <AppText variant="body-bold">Foto dan dokumen legalitas</AppText>
              <AppText variant="small" className="mt-1 leading-5">Upload foto, SK, dan SIUP tetap dinonaktifkan sampai kontrak API tersedia.</AppText>
            </View>
          ) : null}

          <Button className="mt-7" disabled={Object.values(values).some((value) => !value.trim())} onPress={() => setSaved(true)}>
            Simpan perubahan
          </Button>
        </ScreenScroll>
      </View>
    </SafeAreaContainer>
  );
}
