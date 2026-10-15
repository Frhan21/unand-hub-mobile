import { router } from "expo-router";
import type { ComponentProps } from "react";
import { Pressable, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { Avatar } from "@/components/ui/blocks";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { useMockSession } from "@/lib/mock-session";
import { images } from "@/mocks/data";

type IconName = ComponentProps<typeof Icon>["name"];

type MenuItem = { icon: IconName; title: string; subtitle: string; onPress?: () => void; unavailable?: boolean };

type ProfileContent = {
  eyebrow: string;
  name: string;
  subtitle: string;
  avatar: string;
  detailTitle: string;
  detailText: string;
  completion: string | null;
  items: MenuItem[];
};

const profileContent: Record<"mitra" | "dosen", ProfileContent> = {
  mitra: {
    eyebrow: "Profil Mitra",
    name: "Budi Santoso",
    subtitle: "Ketua · Kelompok Tani Lembah Anai",
    avatar: images.budi,
    detailTitle: "Kelengkapan profil",
    detailText: "Lengkapi tanggal lahir dan dokumen legalitas sebelum mengajukan submission baru.",
    completion: "85%",
    items: [
      { icon: "account-outline" as IconName, title: "Informasi pribadi", subtitle: "Kontak, institusi, jabatan, dan biodata" },
      { icon: "file-document-outline" as IconName, title: "Dokumen legalitas", subtitle: "Menunggu dukungan API profil", unavailable: true },
      { icon: "clipboard-text-outline" as IconName, title: "Submission saya", subtitle: "Pantau pengajuan dan tanggapan dosen", onPress: () => router.push("/submission/irigasi") },
      { icon: "briefcase-outline" as IconName, title: "Project saya", subtitle: "Project aktif dan riwayat kolaborasi", onPress: () => router.push("/project") },
    ],
  },
  dosen: {
    eyebrow: "Profil Dosen",
    name: "Dr. Budi Santoso, M.Kom.",
    subtitle: "Sistem Informasi · Fakultas Teknologi Informasi",
    avatar: images.dosenDetail,
    detailTitle: "Bidang kepakaran",
    detailText: "Sistem Informasi, Tata Kelola TI, dan Transformasi Digital",
    completion: null,
    items: [
      { icon: "school-outline" as IconName, title: "Informasi akademik", subtitle: "NIP, fakultas, program studi, dan kepakaran" },
      { icon: "briefcase-outline" as IconName, title: "Project bimbingan", subtitle: "Pantau project dan logbook peserta", onPress: () => router.push("/project") },
    ],
  },
};

export default function ProfileScreen() {
  const { role, signOut } = useMockSession();
  const content = profileContent[role];

  return (
    <SafeAreaContainer edges={["top"]}>
      <ScreenScroll contentClassName="px-5 pb-32 pt-4">
        <AppText variant="small" className="uppercase tracking-[2px] text-primary">{content.eyebrow}</AppText>
        <AppText variant="headline-bold" className="mt-1 text-3xl">Akun Saya</AppText>

        <View className="mt-6 rounded-2xl bg-primary p-5">
          <View className="flex-row items-center gap-4">
            <View className="rounded-full border-2 border-white/60">
              <Avatar uri={content.avatar} label={content.name} size={72} />
            </View>
            <View className="flex-1">
              <AppText variant="headline-bold" className="text-xl text-on-primary">{content.name}</AppText>
              <AppText variant="small" className="mt-1 leading-5 text-on-primary-container">{content.subtitle}</AppText>
            </View>
          </View>
          <Button className="mt-5 bg-white" onPress={() => router.push("/profile/edit" as never)}>
            <AppText variant="body-bold" className="text-primary">Perbarui profil</AppText>
          </Button>
        </View>

        <View className="mt-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-primary-fixed/25">
              <Icon name={role === "mitra" ? "shield-check-outline" : "star-outline"} size={22} color="#018737" />
            </View>
            <View className="flex-1">
              <View className="flex-row justify-between gap-3">
                <AppText variant="body-bold">{content.detailTitle}</AppText>
                {content.completion ? <AppText variant="body-bold" className="text-primary">{content.completion}</AppText> : null}
              </View>
              <AppText variant="small" className="mt-1 leading-5">{content.detailText}</AppText>
            </View>
          </View>
          {content.completion ? (
            <View className="mt-3 h-2 overflow-hidden rounded-full bg-surface-container-high">
              <View className="h-full w-[85%] rounded-full bg-primary" />
            </View>
          ) : null}
        </View>

        <View className="mt-7">
          <AppText variant="headline-bold" className="mb-3 text-lg">Aktivitas dan informasi</AppText>
          <View className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
            {content.items.map((item, index) => (
              <Pressable
                key={item.title}
                accessibilityRole={item.onPress ? "button" : undefined}
                accessibilityState={{ disabled: item.unavailable || !item.onPress }}
                disabled={!item.onPress}
                onPress={item.onPress}
                className={`min-h-[76px] flex-row items-center gap-4 px-4 py-3 active:bg-surface-container-low ${index < content.items.length - 1 ? "border-b border-outline-variant/20" : ""}`}
              >
                <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/20">
                  <Icon name={item.icon} size={22} color="#018737" />
                </View>
                <View className="flex-1">
                  <AppText variant="body-bold">{item.title}</AppText>
                  <AppText variant="small" className="mt-1 leading-4">{item.subtitle}</AppText>
                </View>
                {item.unavailable ? <AppText variant="small">Belum tersedia</AppText> : item.onPress ? <Icon name="chevron-right" size={20} color="#718076" /> : null}
              </Pressable>
            ))}
          </View>
        </View>

        <View className="mt-7 gap-3">
          <Pressable className="min-h-14 flex-row items-center gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest px-4 shadow-ambient" onPress={() => router.push("/settings" as never)}>
            <Icon name="cog-outline" size={22} color="#018737" />
            <AppText variant="body-bold" className="flex-1">Pengaturan dan keamanan</AppText>
            <Icon name="chevron-right" size={20} color="#718076" />
          </Pressable>
          <Button
            variant="danger"
            onPress={() => {
              signOut();
              router.replace("/(auth)/sign-in");
            }}
          >
            Keluar dari akun
          </Button>
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
