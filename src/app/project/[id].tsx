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

export default function ProjectDetailScreen() {
  return (
    <SafeAreaContainer><AppBar title="Detail Project" onBack={() => router.back()} /><ScreenScroll contentClassName="px-5 pb-8">
      <View className="rounded-xl bg-surface-container-lowest p-5 shadow-ambient"><StatusBadge status={project.status} label="Project Aktif" /><AppText variant="headline-bold" className="mt-4 text-2xl">{project.title}</AppText><AppText className="mt-3 leading-6 text-on-surface-variant">{project.description}</AppText><View className="mt-5 gap-3"><Meta icon="account-group-outline" label="Mitra" value={project.partner} /><Meta icon="account-tie-outline" label="Dosen Pendamping" value={project.lecturer} /><Meta icon="shape-outline" label="Kategori" value={project.category} /></View></View>
      <View className="mt-6 flex-row items-center justify-between"><AppText variant="headline-bold" className="text-xl">Logbook Terbaru</AppText><Pressable onPress={() => router.push('/logbook')}><AppText variant="label" className="text-primary">Lihat semua</AppText></Pressable></View>
      <View className="mt-4 gap-3">{logbooks.slice(0, 2).map((item) => <View key={item.id} className="rounded-xl bg-surface-container-low p-4"><View className="flex-row justify-between gap-3"><AppText variant="body-bold" className="flex-1">{item.title}</AppText><StatusBadge status={item.status} label={item.label} /></View><AppText variant="small" className="mt-2">{item.date} · {item.place}</AppText></View>)}</View>
      <Button className="mt-7" onPress={() => router.push('/logbook/new')}>Tambah Logbook</Button><Button variant="outline" className="mt-3">Ajukan Penyelesaian</Button>
    </ScreenScroll></SafeAreaContainer>
  );
}
function Meta({ icon, label, value }: { icon: React.ComponentProps<typeof Icon>['name']; label: string; value: string }) { return <View className="flex-row items-center gap-3"><Icon name={icon} color="#006b2a" /><View className="flex-1"><AppText variant="small">{label}</AppText><AppText variant="body-bold" className="mt-0.5">{value}</AppText></View></View>; }
