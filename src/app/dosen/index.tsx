import { Link, router } from 'expo-router';
import { useDeferredValue, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Avatar, Chip, SearchField } from '@/components/ui/blocks';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { DIRECTORY_ALL, directoryFilters, filterLecturers } from '@/features/post-login/model/dosen-directory';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { lecturers } from '@/mocks/data';

export default function DosenScreen() {
  const { role } = useAuthSession();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState(DIRECTORY_ALL);
  const deferredQuery = useDeferredValue(query);
  const filters = directoryFilters(lecturers);
  // Filter bekerja nyata terhadap fixture — siap dipetakan ke faculty/study
  // program ID saat kontrak direktori terverifikasi.
  const shown = filterLecturers(lecturers, deferredQuery, filter);

  return (
    <SafeAreaContainer>
      <AppBar title="Direktori Dosen" onBack={() => router.back()} />
      <ScreenScroll contentClassName="px-5 pb-8 pt-4">
        <AppText variant="headline-bold" className="text-3xl">
          Temukan Pakar
        </AppText>
        <AppText className="mt-2 leading-6 text-on-surface-variant">
          Temukan dosen berdasarkan fakultas dan bidang keahlian di Universitas Andalas.
        </AppText>
        <View className="mt-5">
          <SearchField placeholder="Cari nama, program studi, atau keahlian" value={query} onChangeText={setQuery} />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="-mx-5 mt-4"
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
        >
          {filters.map((item) => (
            <Chip key={item} selected={filter === item} onPress={() => setFilter(item)}>
              {item}
            </Chip>
          ))}
        </ScrollView>

        <View className="mt-6 gap-4">
          {shown.map((lecturer) => (
            <View key={lecturer.id} className="rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-5 shadow-ambient">
              <View className="flex-row gap-4">
                <Avatar uri={lecturer.image ?? undefined} label={lecturer.name} size={64} />
                <View className="flex-1">
                  <AppText variant="headline-bold" className="text-lg">
                    {lecturer.name}
                  </AppText>
                  <AppText variant="small" className="mt-1">
                    {lecturer.faculty}
                  </AppText>
                  <AppText variant="label" className="mt-1 text-primary">
                    {lecturer.program}
                  </AppText>
                </View>
              </View>
              <AppText variant="small" className="mt-4 leading-5">
                {lecturer.bio}
              </AppText>
              <View className="mt-4 flex-row flex-wrap gap-2">
                {lecturer.expertise.map((skill) => (
                  <View key={skill} className="rounded-full bg-primary-fixed/25 px-3 py-1">
                    <AppText variant="small" className="text-primary">
                      {skill}
                    </AppText>
                  </View>
                ))}
              </View>
              <View className="mt-5 flex-row gap-3">
                <Link href={{ pathname: '/dosen/[id]', params: { id: lecturer.id } }} asChild>
                  <Pressable className="h-12 flex-1 items-center justify-center rounded-xl bg-primary active:opacity-80">
                    <AppText variant="body-bold" className="text-on-primary">
                      Lihat Profil
                    </AppText>
                  </Pressable>
                </Link>
                {role === 'mitra' ? (
                  <Link href={{ pathname: '/chat/[id]', params: { id: lecturer.id } }} asChild>
                    <Pressable
                      accessibilityLabel={`Chat ${lecturer.name}`}
                      className="h-12 w-12 items-center justify-center rounded-xl bg-surface-container-high active:opacity-70"
                    >
                      <Icon name="message-text-outline" color="#018737" />
                    </Pressable>
                  </Link>
                ) : null}
              </View>
            </View>
          ))}

          {shown.length === 0 ? (
            <WorkEmpty
              title="Dosen tidak ditemukan"
              description="Coba nama, program studi, atau bidang keahlian lain."
              icon="account-search-outline"
              actionLabel="Reset pencarian"
              onAction={() => {
                setQuery('');
                setFilter(DIRECTORY_ALL);
              }}
            />
          ) : null}
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
