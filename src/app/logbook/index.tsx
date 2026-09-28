import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { StatusBadge } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { logbooks, project } from '@/mocks/data';

export default function LogbookScreen() {
  return (
    <SafeAreaContainer><AppBar title="Logbook Pengabdian" onBack={() => router.back()} /><ScreenScroll contentClassName="px-5 pb-8">
      <View className="rounded-xl bg-primary p-5"><AppText variant="small" className="text-on-primary-container">PROJECT AKTIF</AppText><AppText variant="headline-bold" className="mt-2 text-xl text-on-primary">{project.title}</AppText><AppText variant="small" className="mt-2 text-on-primary-container">Catat setiap aktivitas lapangan secara runtut.</AppText></View>
      <View className="my-6 flex-row items-center justify-between"><View><AppText variant="headline-bold" className="text-xl">Catatan Kegiatan</AppText><AppText variant="small" className="mt-1">Terbaru ditampilkan lebih dulu</AppText></View><Button onPress={() => router.push('/logbook/new')}>Tambah</Button></View>
      <View className="gap-4">{logbooks.map((item) => <Pressable key={item.id} className="rounded-xl bg-surface-container-lowest p-5 shadow-ambient active:opacity-80"><View className="flex-row items-start justify-between gap-3"><View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-fixed/25"><Icon name="clipboard-text-outline" color="#006b2a" /></View><StatusBadge status={item.status} label={item.label} /></View><AppText variant="headline-bold" className="mt-4 text-lg">{item.title}</AppText><AppText variant="small" className="mt-2 leading-5">{item.detail}</AppText><View className="mt-4 flex-row flex-wrap gap-4"><Meta icon="calendar-outline" text={item.date} /><Meta icon="clock-outline" text={item.time} /><Meta icon="map-marker-outline" text={item.place} /></View></Pressable>)}</View>
    </ScreenScroll></SafeAreaContainer>
  );
}
function Meta({ icon, text }: { icon: React.ComponentProps<typeof Icon>['name']; text: string }) { return <View className="flex-row items-center gap-1.5"><Icon name={icon} size={16} /><AppText variant="small">{text}</AppText></View>; }
