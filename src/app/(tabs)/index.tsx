import { Image } from "expo-image";
import { Link } from "expo-router";
import type { ComponentProps } from "react";
import { Pressable, ScrollView, useWindowDimensions, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { Avatar, SectionHeader, StatusBadge } from "@/components/ui/blocks";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { useMockRole } from "@/lib/mock-session";
import { activities, images, news } from "@/mocks/data";

type IconName = ComponentProps<typeof Icon>["name"];

const roleContent = {
  mitra: {
    name: "Budi",
    subtitle: "Pantau kolaborasi dan lanjutkan pekerjaan hari ini.",
    avatar: images.budi,
    activities: [
      { label: "Submission aktif", title: "Sistem Irigasi Pintar", meta: "Menunggu tanggapan dosen", icon: "file-document-outline" as IconName, href: "/submission/irigasi" as const, status: "submitted" as const, statusLabel: "Dikirim" },
      { label: "Project berjalan", title: "Pendampingan Kelompok Tani", meta: "Logbook terakhir 13 Oktober", icon: "briefcase-outline" as IconName, href: "/project/irigasi" as const, status: "active" as const, statusLabel: "Aktif" },
    ],
  },
  dosen: {
    name: "Dr. Budi",
    subtitle: "Tinjau pengajuan dan project bimbingan Anda.",
    avatar: images.dosenDetail,
    activities: [
      { label: "Perlu ditinjau", title: "Digitalisasi UMKM Limau Manis", meta: "Dikirim oleh Mitra Usaha Bersama", icon: "clipboard-text-outline" as IconName, href: "/submission/umkm" as const, status: "submitted" as const, statusLabel: "Baru" },
      { label: "Project bimbingan", title: "Sistem Irigasi Pintar", meta: "Penyelesaian belum diajukan", icon: "briefcase-outline" as IconName, href: "/project/irigasi" as const, status: "active" as const, statusLabel: "Aktif" },
    ],
  },
};

export default function HomeScreen() {
  const role = useMockRole();
  const content = roleContent[role];
  const { width } = useWindowDimensions();
  const slideWidth = Math.min(width - 40, 420);

  return (
    <SafeAreaContainer edges={["top"]}>
      <ScreenScroll contentClassName="px-5 pb-32 pt-4">

        {/* Header Section */}
        <View className="flex-row items-center justify-between gap-4">
          <View className="flex-1">
            <AppText variant="small" className="uppercase tracking-[2px] text-primary font-bold">Unand Hub</AppText>
            <AppText variant="headline-bold" className="mt-1 text-2xl tracking-tight">Selamat datang, <AppText variant="headline-bold">{content.name}</AppText></AppText>
            <AppText variant="small" className="mt-1 leading-5 text-on-surface-variant">{content.subtitle}</AppText>
          </View>
          <Avatar uri={content.avatar} label={content.name} size={48} />
        </View>

        {/* Slider Section */}
        <View className="mt-8">
          <SectionHeader title="Kegiatan Pengabdian" />
          <ScrollView
            horizontal
            pagingEnabled
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
            className="-mx-5"
            contentContainerStyle={{ paddingHorizontal: 20 }}
            snapToInterval={slideWidth}
          >
            {activities.map((item) => (
              <View key={item.id} className="pr-3" style={{ width: slideWidth }}>
                <View className="h-48 overflow-hidden rounded-2xl bg-primary">
                  <Image source={item.image} contentFit="cover" style={{ width: "100%", height: "100%" }} />
                  <View className="absolute inset-0 justify-end bg-black/35 p-5">
                    <AppText variant="small" className="font-body-bold uppercase tracking-wider text-white/85">{item.location}</AppText>
                    <AppText variant="headline-bold" className="mt-1 text-xl leading-6 text-white" numberOfLines={2}>{item.title}</AppText>
                    <AppText variant="small" className="mt-2 text-white/85" numberOfLines={1}>{item.caption}</AppText>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
          <View className="mt-3 flex-row justify-center gap-1.5">
            {activities.map((item, index) => <View key={item.id} className={index === 0 ? "h-2 w-5 rounded-full bg-primary" : "h-2 w-2 rounded-full bg-outline-variant"} />)}
          </View>
        </View>


        {/* Dosen Directory */}
        <Link href="/dosen" asChild>
          <Pressable className="mt-6 overflow-hidden rounded-2xl bg-primary p-5 active:opacity-90">
            <View className="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-white/10" />
            <View className="flex-row items-center gap-4">
              <View className="h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Icon name="account-search-outline" size={25} color="#ffffff" />
              </View>
              <View className="flex-1">
                <AppText variant="title" className="font-body-bold text-white text-xl">Temukan Dosen</AppText>
                <AppText variant="small" className="mt-1 leading-5 text-on-primary-container">Cari berdasarkan nama, fakultas, program studi, atau kepakaran.</AppText>
              </View>
              <Icon name="chevron-right" size={24} color="#ffffff" />
            </View>
          </Pressable>
        </Link>

        {/* Activity section */}
        <View className="mt-7">
          <SectionHeader title="Aktivitas Saya" action="Lihat semua" />
          <View className="gap-3">
            {content.activities.map((activity) => (
              <Link key={activity.title} href={activity.href} asChild>
                <Pressable className="flex-row items-center gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient active:opacity-75">
                  <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary-fixed/25">
                    <Icon name={activity.icon} size={24} color="#018737" />
                  </View>
                  <View className="flex-1">
                    <AppText variant="small" className="text-primary">{activity.label}</AppText>
                    <AppText variant="body-bold" className="mt-1" numberOfLines={1}>{activity.title}</AppText>
                    <AppText variant="small" className="mt-1" numberOfLines={1}>{activity.meta}</AppText>
                  </View>
                  <StatusBadge status={activity.status} label={activity.statusLabel} />
                </Pressable>
              </Link>
            ))}
          </View>
        </View>




        <View className="mt-8">
          <SectionHeader title="Berita Terkini" action="Lihat semua" />
          <View className="gap-3">
            {news.map((item) => (
              <View key={item.id} className="flex-row gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-3 shadow-ambient">
                <Image source={item.image} contentFit="cover" style={{ width: 88, height: 88, borderRadius: 12 }} />
                <View className="flex-1 py-1">
                  <AppText variant="small" className="font-body-bold uppercase tracking-wider text-primary">{item.category}</AppText>
                  <AppText variant="body-bold" numberOfLines={2} className="mb-2 mt-1 leading-5">{item.title}</AppText>
                  <AppText variant="small">{item.meta}</AppText>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
