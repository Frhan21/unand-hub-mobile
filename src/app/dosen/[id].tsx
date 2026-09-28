import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { images, lecturers } from '@/mocks/data';

export default function DosenDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lecturer = lecturers.find((item) => item.id === id) ?? lecturers[0];

  return (
    <SafeAreaContainer>
      <AppBar title="Profil Dosen" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8">
        <View className="items-center rounded-xl bg-surface-container-lowest p-6 shadow-ambient">
          <Avatar uri={id === 'surya' ? images.dosenDetail : lecturer.image} label={lecturer.name} size={108} />
          <View className="mt-4 flex-row items-center gap-2"><AppText variant="headline-bold" className="text-center text-2xl">{lecturer.name}</AppText><Icon name="check-decagram" color="#006b2a" size={20} /></View>
          <AppText variant="label" className="mt-2 text-center">{lecturer.program} · Universitas Andalas</AppText>
          <AppText variant="small" className="mt-1">NIP {lecturer.nip}</AppText>
          <View className="mt-5 flex-row flex-wrap justify-center gap-2">{lecturer.expertise.map((item) => <View key={item} className="rounded-full bg-primary-fixed/25 px-3 py-1"><AppText variant="small" className="text-primary">{item}</AppText></View>)}</View>
          <View className="mt-6 w-full flex-row gap-3">
            <Pressable onPress={() => router.push({ pathname: '/chat/[id]', params: { id: lecturer.id } })} className="h-12 flex-1 flex-row items-center justify-center gap-2 rounded-xl bg-surface-container-high active:opacity-75"><Icon name="message-text-outline" color="#006b2a" /><AppText variant="body-bold" className="text-primary">Chat</AppText></Pressable>
            <Button className="flex-1" onPress={() => router.push({ pathname: '/submission/new', params: { dosen: lecturer.name } })}>Ajukan Kolaborasi</Button>
          </View>
        </View>

        <Section title="Tentang"><AppText className="leading-6 text-on-surface-variant">{lecturer.bio} Berpengalaman mendampingi program pengabdian masyarakat dan kolaborasi lintas disiplin.</AppText></Section>
        <Section title="Bidang Kepakaran"><View className="gap-3"><InfoRow icon="school-outline" title="Fakultas" value="Fakultas Teknologi Informasi" /><InfoRow icon="book-open-page-variant-outline" title="Program Studi" value={lecturer.program} /><InfoRow icon="certificate-outline" title="Kepakaran Utama" value={lecturer.expertise.join(', ')} /></View></Section>
        <Section title="Riwayat Pengabdian">
          <View className="gap-3"><History title="Implementasi Biogas Skala Rumah Tangga" place="Kabupaten Padang Pariaman · 2024" /><History title="Sistem Irigasi Tetes Pintar untuk Perkebunan" place="Lembah Anai · 2023" /></View>
        </Section>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <View className="mt-7"><AppText variant="headline-bold" className="mb-4 text-xl">{title}</AppText>{children}</View>;
}

function InfoRow({ icon, title, value }: { icon: React.ComponentProps<typeof Icon>['name']; title: string; value: string }) {
  return <View className="flex-row items-center gap-3 rounded-xl bg-surface-container-low p-4"><Icon name={icon} color="#006b2a" /><View className="flex-1"><AppText variant="small">{title}</AppText><AppText variant="body-bold" className="mt-1">{value}</AppText></View></View>;
}

function History({ title, place }: { title: string; place: string }) {
  return <View className="border-l-2 border-primary pl-4"><AppText variant="body-bold">{title}</AppText><AppText variant="small" className="mt-1">{place}</AppText></View>;
}
