import { Image } from "expo-image";
import { Link } from "expo-router";
import type { ComponentProps } from "react";
import { Pressable, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { Avatar, SearchField, SectionHeader } from "@/components/ui/blocks";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { images, news } from "@/mocks/data";

type IconName = ComponentProps<typeof Icon>["name"];

const quickActions = [
  { label: "Cari Dosen", icon: "account-search-outline" as IconName, href: "/(tabs)/dosen" as const },
  { label: "Ajukan", icon: "file-document-edit-outline" as IconName, href: "/submission/new" as const },
  { label: "Project", icon: "briefcase-outline" as IconName, href: "/project" as const },
  { label: "Chat", icon: "message-text-outline" as IconName, href: "/(tabs)/chat" as const },
];

export default function HomeScreen() {
  return (
    <SafeAreaContainer edges={["top"]}>
      <ScreenScroll contentClassName="px-5 pb-36 pt-4">
        <View className="flex-row items-center justify-between gap-4">
          <View className="flex-1">
            <AppText variant="small" className="uppercase tracking-[2px] text-primary">
              Unand Hub
            </AppText>
            <AppText variant="headline-bold" className="mt-1 text-2xl tracking-tight">
              Selamat datang, Budi
            </AppText>
            <AppText variant="small" className="mt-1 text-on-surface-variant">
              Mari lanjutkan kolaborasi hari ini.
            </AppText>
          </View>
          <Avatar uri={images.budi} label="Budi Santoso" size={48} />
        </View>

        <View className="mt-6">
          <SearchField placeholder="Cari dosen atau bidang keahlian" />
        </View>

        <View className="mt-6 overflow-hidden rounded-3xl bg-primary p-6">
          <View className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-white/10" />
          <View className="absolute -bottom-14 right-14 h-28 w-28 rounded-full bg-primary-fixed/15" />
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
            <Icon name="handshake-outline" size={26} color="#ffffff" />
          </View>
          <AppText variant="subtitle" className="mt-5 max-w-[280px] text-2xl leading-8 text-on-primary">
            Mulai kolaborasi yang berdampak
          </AppText>
          <AppText variant="small" className="mt-2 max-w-[290px] leading-5 text-on-primary-container">
            Temukan dosen yang tepat untuk menjawab kebutuhan komunitas Anda.
          </AppText>
          <View className="mt-5 self-start">
            <Link href="/(tabs)/dosen" asChild>
              <Button className="bg-white">
                <AppText variant="body-bold" className="text-primary">
                  Temukan Dosen
                </AppText>
              </Button>
            </Link>
          </View>
        </View>

        <View className="mt-8">
          <AppText variant="headline-bold" className="text-xl">
            Akses Cepat
          </AppText>
          <View className="mt-4 flex-row justify-between gap-2">
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href} asChild>
                <Pressable
                  accessibilityLabel={action.label}
                  className="min-h-24 flex-1 items-center justify-center gap-2 rounded-2xl bg-surface-container-low px-1 active:opacity-70"
                >
                  <View className="h-11 w-11 items-center justify-center rounded-full bg-primary-fixed/40">
                    <Icon name={action.icon} size={23} color="#006b2a" />
                  </View>
                  <AppText variant="small" numberOfLines={1} className="text-center font-body-bold">
                    {action.label}
                  </AppText>
                </Pressable>
              </Link>
            ))}
          </View>
        </View>

        <View className="mt-8">
          <SectionHeader title="Berita Terkini" action="Lihat semua" />
          <View className="gap-4">
            {news.map((item) => (
              <View key={item.id} className="flex-row gap-4 rounded-2xl bg-surface-container-lowest p-3 shadow-ambient">
                <Image
                  source={item.image}
                  contentFit="cover"
                  style={{ width: 92, height: 92, borderRadius: 14 }}
                />
                <View className="flex-1 py-1">
                  <AppText variant="small" className="font-body-bold uppercase tracking-wider text-primary">
                    {item.category}
                  </AppText>
                  <AppText variant="body-bold" numberOfLines={2} className="mb-2 mt-1 leading-5">
                    {item.title}
                  </AppText>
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
