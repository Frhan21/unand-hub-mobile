import { useState } from "react";
import { Pressable, ScrollView, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { cn } from "@/lib/utils";
import { notifications } from "@/mocks/data";

const filters = ["Semua", "Sistem", "Pesan", "Aktivitas"] as const;

export default function NotificationsScreen() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Semua");

  return (
    <SafeAreaContainer edges={["top"]}>
      <ScreenScroll contentClassName="px-5 pb-32 pt-4">
        <View className="flex-row items-start justify-between gap-4">
          <View className="flex-1">
            <AppText variant="headline-bold" className="text-3xl">Notifikasi</AppText>
            <AppText variant="small" className="mt-1">4 pembaruan terbaru</AppText>
          </View>
          <Pressable accessibilityRole="button" className="min-h-11 justify-center px-1" onPress={() => {}}>
            <AppText variant="body-bold" className="text-sm text-primary">Tandai dibaca</AppText>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="-mx-5 mt-5"
          style={{ flexGrow: 0, height: 44 }}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
        >
          {filters.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected: filter === item }}
              className={cn(
                "h-11 items-center justify-center rounded-full border px-4 active:opacity-75",
                filter === item
                  ? "border-primary bg-primary"
                  : "border-outline-variant/30 bg-surface-container-low",
              )}
              onPress={() => setFilter(item)}
            >
              <AppText variant="label" className={filter === item ? "text-on-primary" : "text-on-surface"}>{item}</AppText>
            </Pressable>
          ))}
        </ScrollView>

        <View className="mt-4 gap-3">
          {notifications.map((item, index) => (
            <View key={item.id} className="flex-row gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
              <View className="h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: `${item.tone}18` }}>
                <Icon name={item.icon} size={23} color={item.tone} />
              </View>
              <View className="flex-1">
                <View className="flex-row items-center gap-2">
                  <AppText variant="body-bold" className="flex-1">{item.title}</AppText>
                  {index < 2 ? <View className="h-2 w-2 rounded-full bg-primary" /> : null}
                </View>
                <AppText variant="small" className="mt-1 leading-5">{item.body}</AppText>
                <AppText variant="small" className="mt-2 text-primary">{item.time}</AppText>
              </View>
            </View>
          ))}
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
