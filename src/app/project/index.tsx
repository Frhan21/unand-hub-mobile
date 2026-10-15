import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Avatar, StatusBadge } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { images, project } from '@/mocks/data';

export default function ProjectListScreen() {
  return (
    <SafeAreaContainer>
      <AppBar title="Project & Submission" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8 pt-6">
        <View className="rounded-xl bg-primary p-6"><AppText variant="small" className="uppercase tracking-widest text-on-primary-container">Kolaborasi Mitra</AppText><AppText variant="headline-bold" className="mt-2 text-2xl text-on-primary">Wujudkan solusi bersama dosen Unand.</AppText><View className="mt-5 self-start"><Button className="bg-white" onPress={() => router.push('/submission/new')}><AppText variant="body-bold" className="text-primary">Ajukan Masalah Baru</AppText></Button></View></View>
        <AppText variant="headline-bold" className="mb-4 mt-8 text-xl">Status Project</AppText>
        <View className="flex-row gap-3"><Stat icon="sync" value="3" label="Aktif" color="#018737" /><Stat icon="check-circle-outline" value="12" label="Selesai" color="#6b7280" /></View>
        <AppText variant="headline-bold" className="mb-4 mt-8 text-xl">Project Berjalan</AppText>
        <Pressable onPress={() => router.push({ pathname: '/project/[id]', params: { id: project.id } })} className="rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-5 shadow-ambient active:opacity-80"><View className="flex-row items-start justify-between gap-3"><View className="flex-1"><StatusBadge status="active" label="Aktif" /><AppText variant="headline-bold" className="mt-3 text-lg">{project.title}</AppText><AppText variant="small" className="mt-1">{project.partner}</AppText></View><Icon name="chevron-right" /></View><View className="mt-5 flex-row justify-between"><AppText variant="small">Progress</AppText><AppText variant="body-bold" className="text-primary">{project.progress}%</AppText></View><View className="mt-2 h-2 overflow-hidden rounded-full bg-secondary-container"><View className="h-full w-[65%] rounded-full bg-primary" /></View></Pressable>
        <AppText variant="headline-bold" className="mb-4 mt-8 text-xl">Dosen Tersimpan</AppText>
        <View className="gap-3"><SavedLecturer image={images.surya} name="Prof. Dr. Ir. Budi S." detail="Fakultas Pertanian · Agronomi" /><SavedLecturer image={images.rina} name="Dr. Siti Aminah, M.Kom" detail="FTI · AI & Data Mining" /></View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Stat({ icon, value, label, color }: { icon: React.ComponentProps<typeof Icon>['name']; value: string; label: string; color: string }) { return <View className="flex-1 rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient"><Icon name={icon} color={color} /><AppText variant="headline-bold" className="mt-3 text-3xl">{value}</AppText><AppText variant="small">{label}</AppText></View>; }
function SavedLecturer({ image, name, detail }: { image: string; name: string; detail: string }) { return <View className="flex-row items-center gap-3 rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient"><Avatar uri={image} label={name} /><View className="flex-1"><AppText variant="body-bold">{name}</AppText><AppText variant="small" className="mt-1">{detail}</AppText></View><Icon name="bookmark" color="#018737" /></View>; }
