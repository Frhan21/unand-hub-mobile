import { router } from "expo-router";
import { Pressable, View } from "react-native";

import { AppBar } from "@/components/ui/app-bar";
import { AppText } from "@/components/ui/app-text";
import { StatusBadge } from "@/components/ui/blocks";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { project } from "@/mocks/data";

const weekDays = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const calendarDays = Array.from({ length: 35 }, (_, index) => index - 1);
const activityDays = new Set([11, 13, 18, 24]);

export default function ProjectDetailScreen() {
  return (
    <SafeAreaContainer>
      <AppBar title="Detail Project" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8 pt-6">
        <View className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient p-7 mt-10">
          <StatusBadge status={project.status} label="Project Aktif" />
          <AppText variant="headline-bold" className="mt-4 text-3xl font-bold tracking-tight">{project.title}</AppText>
          <AppText className="mt-3 leading-6 text-on-surface-variant">{project.description}</AppText>
          <View className="mt-5 gap-3">
            <Meta icon="account-group-outline" label="Mitra" value={project.partner} />
            <Meta icon="account-tie-outline" label="Dosen Pendamping" value={project.lecturer} />
            <Meta icon="shape-outline" label="Kategori" value={project.category} />
          </View>
        </View>

        <View className="mt-6 flex-row items-center justify-between">
          <View>
            <AppText variant="headline-bold" className="text-xl">Kalender Logbook</AppText>
            <AppText variant="small" className="mt-1">Oktober 2026</AppText>
          </View>
          <Pressable className="min-h-11 justify-center" onPress={() => router.push("/logbook")}>
            <AppText variant="label" className="text-primary">Lihat semua</AppText>
          </Pressable>
        </View>

        <View className="mt-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient p-4">
          <View className="mb-3 flex-row items-center justify-between">
            <Pressable accessibilityLabel="Bulan sebelumnya" className="h-10 w-10 items-center justify-center rounded-full bg-surface-container-low">
              <Icon name="chevron-left" size={21} />
            </Pressable>
            <AppText variant="body-bold">Oktober 2026</AppText>
            <Pressable accessibilityLabel="Bulan berikutnya" className="h-10 w-10 items-center justify-center rounded-full bg-surface-container-low">
              <Icon name="chevron-right" size={21} />
            </Pressable>
          </View>
          <View className="flex-row">
            {weekDays.map((day) => <AppText key={day} variant="small" className="flex-1 text-center font-body-bold">{day}</AppText>)}
          </View>
          <View className="mt-2 flex-row flex-wrap">
            {calendarDays.map((day, index) => (
              <View key={index} className="h-11 items-center justify-center" style={{ width: "14.2857%" }}>
                {day > 0 && day <= 31 ? (
                  <View className={day === 13 ? "h-9 w-9 items-center justify-center rounded-full bg-primary" : "h-9 w-9 items-center justify-center"}>
                    <AppText variant="small" className={day === 13 ? "font-body-bold text-on-primary" : "text-on-surface"}>{day}</AppText>
                    {activityDays.has(day) && day !== 13 ? <View className="absolute bottom-0.5 h-1.5 w-1.5 rounded-full bg-primary" /> : null}
                  </View>
                ) : null}
              </View>
            ))}
          </View>
          <View className="mt-3 flex-row items-center gap-2 rounded-xl bg-primary-fixed/15 p-3">
            <View className="h-2 w-2 rounded-full bg-primary" />
            <AppText variant="small" className="flex-1">13 Oktober · Survei Sistem Irigasi · Lembah Anai</AppText>
          </View>
        </View>

        <Button className="mt-7" onPress={() => router.push("/logbook/new")}>Tambah Logbook</Button>
        <Button variant="outline" className="mt-3">Ajukan Penyelesaian</Button>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Meta({ icon, label, value }: { icon: React.ComponentProps<typeof Icon>["name"]; label: string; value: string }) {
  return (
    <View className="flex-row items-center gap-3">
      <Icon name={icon} color="#018737" />
      <View className="flex-1">
        <AppText variant="small">{label}</AppText>
        <AppText variant="body-bold" className="mt-0.5">{value}</AppText>
      </View>
    </View>
  );
}
