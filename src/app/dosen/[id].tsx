import { router, useLocalSearchParams } from "expo-router";
import { Pressable, View } from "react-native";

import { AppBar } from "@/components/ui/app-bar";
import { AppText } from "@/components/ui/app-text";
import { Avatar } from "@/components/ui/blocks";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { useMockRole } from "@/lib/mock-session";
import { lecturers } from "@/mocks/data";

export default function DosenDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const role = useMockRole();
  const lecturer = lecturers.find((item) => item.id === id);

  if (!lecturer) return <SafeAreaContainer><AppBar title="Profil Dosen" onBack={() => router.back()} /><View className="flex-1 items-center justify-center px-8"><Icon name="account-alert-outline" size={44} color="#718076" /><AppText variant="headline-bold" className="mt-4 text-xl">Dosen tidak ditemukan</AppText><AppText className="mt-2 text-center">Profil mungkin sudah tidak tersedia.</AppText></View></SafeAreaContainer>;

  return (
    <SafeAreaContainer>
      <AppBar title="Profil Dosen" onBack={() => router.back()} />
      <ScreenScroll contentClassName="pb-8">
        <View className="border-b border-outline-variant/60 bg-primary px-5 pb-7 pt-6">
          <View className="flex-row items-center gap-4">
            <View className="rounded-full border-2 border-white/70"><Avatar uri={lecturer.image} label={lecturer.name} size={88} /></View>
            <View className="flex-1">
              <AppText variant="headline-bold" className="text-2xl leading-7 text-on-primary">{lecturer.name}</AppText>
              <AppText variant="small" className="mt-2 text-on-primary-container">NIP {lecturer.nip}</AppText>
              <AppText variant="small" className="mt-1 text-on-primary-container">{lecturer.program} · Universitas Andalas</AppText>
            </View>
          </View>
          <View className="mt-5 flex-row flex-wrap gap-2">
            {lecturer.expertise.map((item) => <View key={item} className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5"><AppText variant="small" className="font-body-bold text-white">{item}</AppText></View>)}
          </View>
        </View>

        <View className="px-5">
          <View className="mt-5 flex-row gap-3">
            <Pressable onPress={() => router.push({ pathname: "/chat/[id]", params: { id: lecturer.id } })} className="h-13 flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-primary bg-surface-container-lowest active:opacity-75"><Icon name="message-text-outline" color="#018737" /><AppText variant="body-bold" className="text-primary">Hubungi via Chat</AppText></Pressable>
            {role === "mitra" ? <Button className="flex-1" onPress={() => router.push({ pathname: "/submission/new", params: { dosen: lecturer.name } })}>Ajukan Kolaborasi</Button> : null}
          </View>

          <Section icon="account-details-outline" title="Ringkasan Kepakaran">
            <AppText className="leading-6 text-on-surface-variant">{lecturer.bio} Berpengalaman mendampingi program pengabdian masyarakat dan kolaborasi lintas disiplin.</AppText>
          </Section>

          <Section icon="school-outline" title="Informasi Akademik">
            <View className="overflow-hidden rounded-2xl border border-outline-variant/70 bg-surface-container-lowest">
              <InfoRow title="Fakultas" value="Fakultas Teknologi Informasi" />
              <InfoRow title="Program Studi" value={lecturer.program} divider />
              <InfoRow title="Kepakaran Utama" value={lecturer.expertise.join(", ")} divider />
            </View>
          </Section>

          <Section icon="account-group-outline" title="Riwayat Pengabdian Masyarakat">
            <View className="gap-3">
              <History icon="compost" year="2024 · Padang Pariaman" title="Implementasi Biogas Skala Rumah Tangga" />
              <History icon="water-outline" year="2023 · Kabupaten Solok" title="Sistem Irigasi Tetes Pintar untuk Perkebunan" />
            </View>
          </Section>
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Section({ icon, title, children }: { icon: React.ComponentProps<typeof Icon>["name"]; title: string; children: React.ReactNode }) {
  return <View className="mt-7"><View className="mb-4 flex-row items-center gap-2"><View className="h-9 w-9 items-center justify-center rounded-lg bg-secondary-container"><Icon name={icon} color="#018737" size={20} /></View><AppText variant="headline-bold" className="text-xl">{title}</AppText></View>{children}</View>;
}
function InfoRow({ title, value, divider }: { title: string; value: string; divider?: boolean }) {
  return <View className={`px-4 py-4 ${divider ? "border-t border-outline-variant/60" : ""}`}><AppText variant="small">{title}</AppText><AppText variant="body-bold" className="mt-1">{value}</AppText></View>;
}
function History({ icon, year, title }: { icon: React.ComponentProps<typeof Icon>["name"]; year: string; title: string }) {
  return <View className="flex-row gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient"><View className="h-11 w-11 items-center justify-center rounded-xl bg-primary"><Icon name={icon} color="#ffffff" size={22} /></View><View className="flex-1"><AppText variant="small" className="font-body-bold text-primary">{year}</AppText><AppText variant="body-bold" className="mt-1 leading-5">{title}</AppText></View></View>;
}
