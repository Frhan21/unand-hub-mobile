import { router } from "expo-router";
import { Pressable, View } from "react-native";

import { AppBar } from "@/components/ui/app-bar";
import { AppText } from "@/components/ui/app-text";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { logbooks, project } from "@/mocks/data";

export default function LogbookScreen() {
  return (
    <SafeAreaContainer>
      <AppBar title="Logbook Pengabdian" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8 pt-6">
        <View className="rounded-2xl bg-primary p-5">
          <AppText variant="small" className="font-body-bold uppercase tracking-wider text-on-primary-container">Project aktif</AppText>
          <AppText variant="headline-bold" className="mt-2 text-xl text-on-primary">{project.title}</AppText>
          <AppText variant="small" className="mt-2 leading-5 text-on-primary-container">Dokumentasikan kegiatan lapangan dan hasil pendampingan.</AppText>
        </View>

        <View className="my-6 flex-row items-center justify-between">
          <View>
            <AppText variant="headline-bold" className="text-xl font-bold">Catatan kegiatan</AppText>
            <AppText variant="small" className="mt-1">Terbaru ditampilkan lebih dulu</AppText>
          </View>
          <Button onPress={() => router.push("/logbook/new")}>Tambah</Button>
        </View>

        <View className="overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
          {logbooks.map((item, index) => (
            <Pressable key={item.id} className={`p-5 active:bg-surface-container-low ${index < logbooks.length - 1 ? "border-b border-outline-variant/60" : ""}`}>
              <View className="flex-row items-start gap-4">
                <View className="h-11 w-11 items-center justify-center rounded-xl bg-secondary-container">
                  <Icon name="clipboard-text-outline" color="#018737" />
                </View>
                <View className="flex-1">
                  <AppText variant="headline-bold" className="text-lg">{item.title}</AppText>
                  <AppText variant="small" className="mt-2 leading-5">{item.detail}</AppText>
                  <View className="mt-4 gap-2">
                    <Meta icon="calendar-outline" text={item.date} />
                    <Meta icon="clock-outline" text={item.time} />
                    <Meta icon="map-marker-outline" text={item.place} />
                  </View>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Meta({ icon, text }: { icon: React.ComponentProps<typeof Icon>["name"]; text: string }) {
  return <View className="flex-row items-center gap-2"><Icon name={icon} size={16} color="#506055" /><AppText variant="small">{text}</AppText></View>;
}
