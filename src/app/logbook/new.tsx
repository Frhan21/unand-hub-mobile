import { router } from "expo-router";
import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";

import { AppBar } from "@/components/ui/app-bar";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";

export default function NewLogbookScreen() {
  const [detail, setDetail] = useState("");
  return (
    <SafeAreaContainer>
      <AppBar title="Tambah Logbook" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8 pt-6">
        <View className="mb-6 rounded-lg bg-primary p-6 mt-8">
          <AppText variant="small" className="text-white font-body-bold tracking-wider text-sm">
            PROJECT
          </AppText>
          <AppText
            variant="body-bold"
            className="mt-1 text-on-primary text-3xl font-bold"
          >
            Pengembangan Sistem Irigasi Pintar
          </AppText>
        </View>
        <Field label="Judul Kegiatan">
          <TextInput
            placeholder="Contoh: Survei lokasi"
            className="h-14 rounded-md border border-outline-variant/50 bg-surface-container-lowest px-4 font-body text-on-surface"
          />
        </Field>
        <View className="flex-row gap-3">
          <View className="flex-1">
            <Field label="Tanggal">
              <Picker icon="calendar-outline" text="24 Okt 2024" />
            </Field>
          </View>
          <View className="flex-1">
            <Field label="Waktu">
              <Picker icon="clock-outline" text="09.00 - 11.30" />
            </Field>
          </View>
        </View>
        <Field label="Lokasi">
          <View className="h-14 flex-row items-center gap-3 rounded-md border border-outline-variant/50 bg-surface-container-lowest px-4">
            <Icon name="map-marker-outline" />
            <TextInput
              className="flex-1 font-body text-on-surface"
              placeholder="Lokasi kegiatan"
            />
          </View>
        </Field>
        <Field label="Detail Kegiatan">
          <TextInput
            value={detail}
            onChangeText={setDetail}
            multiline
            scrollEnabled={false}
            textAlignVertical="top"
            placeholder="Jelaskan kegiatan, hasil, dan tindak lanjut..."
            className="min-h-36 rounded-md border border-outline-variant/50 bg-surface-container-lowest p-4 font-body text-on-surface"
          />
        </Field>
        <Field label="Lampiran (maks. 5)">
          <Pressable className="min-h-24 items-center justify-center rounded-xl border border-dashed border-outline-variant bg-surface-container-low/40">
            <Icon name="cloud-upload-outline" color="#018737" size={28} />
            <AppText variant="label" className="mt-2 text-primary">
              Tambah foto atau dokumen
            </AppText>
          </Pressable>
        </Field>
        <Button
          size="lg"
          disabled={!detail}
          onPress={() => router.replace("/logbook")}
        >
          Simpan Logbook
        </Button>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <View className="mb-5">
      <AppText variant="body-bold" className="mb-2 text-sm">
        {label}
      </AppText>
      {children}
    </View>
  );
}
function Picker({
  icon,
  text,
}: {
  icon: React.ComponentProps<typeof Icon>["name"];
  text: string;
}) {
  return (
    <Pressable className="h-14 flex-row items-center gap-2 rounded-md border border-outline-variant/50 bg-surface-container-lowest px-3">
      <Icon name={icon} size={19} />
      <AppText variant="small">{text}</AppText>
    </Pressable>
  );
}
