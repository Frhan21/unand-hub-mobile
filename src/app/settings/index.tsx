import { router } from "expo-router";
import type { ComponentProps } from "react";
import { Pressable, Switch, View } from "react-native";

import { AppBar } from "@/components/ui/app-bar";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { useMockSession } from "@/lib/mock-session";
import { useState } from "react";

type IconName = ComponentProps<typeof Icon>["name"];

const rows: { icon: IconName; title: string; subtitle: string }[] = [
  { icon: "lock-outline", title: "Ubah kata sandi", subtitle: "Perbarui kata sandi akun" },
  { icon: "cellphone-key", title: "Sesi perangkat", subtitle: "Lihat perangkat yang sedang masuk" },
  { icon: "help-circle-outline", title: "Pusat bantuan", subtitle: "Panduan penggunaan Unand Hub" },
  { icon: "information-outline", title: "Tentang aplikasi", subtitle: "Versi dan informasi layanan" },
];

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const { signOut } = useMockSession();

  return (
    <SafeAreaContainer>
      <View className="flex-1 bg-background">
        <AppBar title="Pengaturan & Keamanan" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5 pb-8 pt-4">
          <AppText variant="headline-bold" className="text-xl">Preferensi</AppText>
          <View className="mt-3 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest px-4 shadow-ambient">
            <View className="min-h-[76px] flex-row items-center gap-4">
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/20">
                <Icon name="bell-outline" size={22} color="#018737" />
              </View>
              <View className="flex-1">
                <AppText variant="body-bold">Notifikasi dalam aplikasi</AppText>
                <AppText variant="small" className="mt-1">Preferensi mock, belum tersimpan ke server</AppText>
              </View>
              <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: "#D5DDD6", true: "#B7E7C2" }} thumbColor="#018737" />
            </View>
          </View>

          <AppText variant="headline-bold" className="mb-3 mt-7 text-xl">Akun dan dukungan</AppText>
          <View className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
            {rows.map((row, index) => (
              <Pressable key={row.title} className={`min-h-[76px] flex-row items-center gap-4 px-4 py-3 active:bg-surface-container-low ${index < rows.length - 1 ? "border-b border-outline-variant/20" : ""}`}>
                <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/20">
                  <Icon name={row.icon} size={22} color="#018737" />
                </View>
                <View className="flex-1">
                  <AppText variant="body-bold">{row.title}</AppText>
                  <AppText variant="small" className="mt-1">{row.subtitle}</AppText>
                </View>
                <Icon name="chevron-right" size={20} color="#718076" />
              </Pressable>
            ))}
          </View>

          <Button variant="danger" className="mt-8" onPress={() => { signOut(); router.replace("/(auth)/sign-in"); }}>
            Keluar dari akun
          </Button>
          <AppText variant="small" className="mt-3 text-center">Aksi keamanan masih berupa mock sampai integrasi API.</AppText>
        </ScreenScroll>
      </View>
    </SafeAreaContainer>
  );
}
