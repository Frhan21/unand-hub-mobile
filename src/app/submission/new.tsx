import { router, useLocalSearchParams } from "expo-router";
import { useState, type ReactNode } from "react";
import { Pressable, TextInput, View } from "react-native";

import { AppBar } from "@/components/ui/app-bar";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";

export default function NewSubmissionScreen() {
  const { dosen = "Dr. Aris Purwanto" } = useLocalSearchParams<{ dosen?: string }>();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  return (
    <SafeAreaContainer>
      <AppBar title="Ajukan Permasalahan" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8 pt-6">
        <View className="mb-7 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
          <View className="flex-row items-center gap-3">
            <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Icon name="account-tie-outline" color="#ffffff" size={24} />
            </View>
            <View className="flex-1">
              <AppText variant="small">Dosen tujuan</AppText>
              <AppText variant="body-bold" className="mt-1">{dosen}</AppText>
              <AppText variant="small" className="mt-0.5">Pakar pertanian berkelanjutan</AppText>
            </View>
          </View>
          <Pressable className="mt-4 min-h-11 flex-row items-center justify-center gap-2 rounded-xl bg-secondary-container">
            <Icon name="message-text-outline" color="#018737" size={19} />
            <AppText variant="body-bold" className="text-primary">Chat untuk konsultasi</AppText>
          </Pressable>
        </View>

        <Field label="Judul pengajuan">
          <TextInput accessibilityLabel="Judul pengajuan" value={title} onChangeText={setTitle} placeholder="Contoh: Sistem irigasi hemat air" placeholderTextColor="#718076" className="h-14 rounded-md border border-outline-variant bg-surface-container-lowest px-4 font-body text-on-surface" />
        </Field>
        <Field label="Lokasi kegiatan">
          <View className="h-14 flex-row items-center gap-3 rounded-md border border-outline-variant bg-surface-container-lowest px-4">
            <Icon name="map-marker-outline" color="#018737" />
            <TextInput accessibilityLabel="Lokasi kegiatan" value={location} onChangeText={setLocation} className="flex-1 font-body text-on-surface" placeholder="Kabupaten atau kota" placeholderTextColor="#718076" />
          </View>
        </Field>
        <Field label="Deskripsi permasalahan">
          <TextInput accessibilityLabel="Deskripsi permasalahan" value={description} onChangeText={setDescription} multiline scrollEnabled={false} textAlignVertical="top" placeholder="Jelaskan kondisi, kebutuhan, dan dampak yang diharapkan..." placeholderTextColor="#718076" className="min-h-36 rounded-md border border-outline-variant bg-surface-container-lowest p-4 font-body text-on-surface" />
        </Field>
        <Field label="Lampiran" helper="Maksimal 3 file, masing-masing 20 MB">
          <Pressable className="min-h-24 items-center justify-center rounded-xl border border-dashed border-outline bg-surface-container-low/60">
            <Icon name="cloud-upload-outline" color="#018737" size={28} />
            <AppText variant="body-bold" className="mt-2 text-primary">Tambah dokumen</AppText>
          </Pressable>
        </Field>

        <View className="mb-6 flex-row gap-3 rounded-xl bg-tertiary/20 p-4">
          <Icon name="information-outline" color="#746300" />
          <AppText variant="small" className="flex-1 leading-5">Pengajuan langsung berstatus dikirim. Pastikan informasi sudah benar sebelum melanjutkan.</AppText>
        </View>
        <Button size="lg" disabled={!title.trim() || !location.trim() || !description.trim()} onPress={() => router.replace({ pathname: "/submission/[id]", params: { id: "sub-irigasi" } })}>Kirim pengajuan</Button>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Field({ label, helper, children }: { label: string; helper?: string; children: ReactNode }) {
  return <View className="mb-5"><AppText variant="body-bold" className="mb-2 text-sm">{label}</AppText>{children}{helper ? <AppText variant="small" className="mt-2">{helper}</AppText> : null}</View>;
}
