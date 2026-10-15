import { Link, router } from 'expo-router';
import { useDeferredValue, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Avatar, Chip, SearchField } from '@/components/ui/blocks';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { lecturers } from '@/mocks/data';

const filters = ['Semua Bidang', 'Teknologi Informasi', 'IoT', 'Data Science'];

export default function DosenScreen() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(filters[0]);
  const deferredQuery = useDeferredValue(query.toLowerCase());
  const shown = lecturers.filter((item) => !deferredQuery || `${item.name} ${item.program} ${item.expertise.join(' ')}`.toLowerCase().includes(deferredQuery));

  return (
    <SafeAreaContainer>
      <AppBar title="Direktori Dosen" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8 pt-4">
        <AppText variant="headline-bold" className="text-3xl">Temukan Pakar</AppText>
        <AppText className="mt-2 leading-6 text-on-surface-variant">Temukan dosen berdasarkan bidang keahlian di Universitas Andalas.</AppText>
        <View className="mt-5"><SearchField placeholder="Cari nama atau keahlian" value={query} onChangeText={setQuery} /></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-5 mt-4" contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}>
          {filters.map((item) => <Chip key={item} selected={filter === item} onPress={() => setFilter(item)}>{item}</Chip>)}
        </ScrollView>
        <View className="mt-6 gap-4">
          {shown.map((lecturer) => (
            <View key={lecturer.id} className="rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-5 shadow-ambient">
              <View className="flex-row gap-4">
                <Avatar uri={lecturer.image} label={lecturer.name} size={64} />
                <View className="flex-1">
                  <AppText variant="headline-bold" className="text-lg">{lecturer.name}</AppText>
                  <AppText variant="small" className="mt-1">NIP {lecturer.nip}</AppText>
                  <AppText variant="label" className="mt-1 text-primary">{lecturer.program}</AppText>
                </View>
              </View>
              <AppText variant="small" className="mt-4 leading-5">{lecturer.bio}</AppText>
              <View className="mt-4 flex-row flex-wrap gap-2">
                {lecturer.expertise.map((skill) => <View key={skill} className="rounded-full bg-primary-fixed/25 px-3 py-1"><AppText variant="small" className="text-primary">{skill}</AppText></View>)}
              </View>
              <View className="mt-5 flex-row gap-3">
                <Link href={{ pathname: '/dosen/[id]', params: { id: lecturer.id } }} asChild>
                  <Pressable className="h-12 flex-1 items-center justify-center rounded-xl bg-primary active:opacity-80"><AppText variant="body-bold" className="text-on-primary">Lihat Profil</AppText></Pressable>
                </Link>
                <Link href={{ pathname: '/chat/[id]', params: { id: lecturer.id } }} asChild>
                  <Pressable accessibilityLabel={`Chat ${lecturer.name}`} className="h-12 w-12 items-center justify-center rounded-xl bg-surface-container-high active:opacity-70"><Icon name="message-text-outline" color="#018737" /></Pressable>
                </Link>
              </View>
            </View>
          ))}
          {shown.length === 0 ? <View className="items-center py-16"><Icon name="account-search-outline" size={42} color="#718076" /><AppText variant="body-bold" className="mt-4">Dosen tidak ditemukan</AppText><AppText variant="small" className="mt-1">Coba nama atau bidang keahlian lain.</AppText></View> : null}
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
