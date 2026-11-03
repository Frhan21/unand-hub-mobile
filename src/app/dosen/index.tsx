import { Link, router } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Avatar, SearchField } from '@/components/ui/blocks';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { DirectoryFilterModal } from '@/features/post-login/components/directory-filter-modal';
import { WorkEmpty, WorkError, WorkLoading } from '@/features/post-login/components/work-states';
import {
  activeFilterCount,
  applyFilterDraft,
  createFilterDraft,
  emptyDirectoryFilter,
  serializeDirectoryFilter,
  type DirectoryFilter,
} from '@/features/post-login/model/directory-filter';
import {
  initialDirectoryState,
  mergeDirectoryPage,
  resetDirectoryState,
  type DirectoryPage,
  type DirectorySource,
  type DirectoryState,
  type LecturerDirectoryItem,
} from '@/features/post-login/model/dosen-directory';
import { userService } from '@/services/users/users-service';
import type { Dosen } from '@/types/users';

const PAGE_SIZE = 10;

function publicLecturer(user: Dosen): LecturerDirectoryItem {
  const profile = user.dosen_profile;
  return {
    id: user.id,
    name: user.name,
    faculty: profile?.faculty ?? 'Fakultas belum tersedia',
    program: profile?.study_program ?? 'Program studi belum tersedia',
    bio: profile?.summary ?? '',
    expertise: [],
    image: profile?.image_url,
  };
}

export default function DosenScreen() {
  const [query, setQuery] = useState('');
  const [appliedFilter, setAppliedFilter] = useState<DirectoryFilter>(emptyDirectoryFilter);
  const [draftFilter, setDraftFilter] = useState<DirectoryFilter>(emptyDirectoryFilter);
  const [filterVisible, setFilterVisible] = useState(false);
  const filterRef = useRef(appliedFilter);
  const [directory, setDirectory] = useState<DirectoryState>(initialDirectoryState);
  const stateRef = useRef(directory);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inFlight = useRef(new Set<string>());

  useEffect(() => { stateRef.current = directory; }, [directory]);

  const load = useCallback(async (state: DirectoryState, append = false) => {
    const sources = (Object.keys(state.sources) as DirectorySource[]).filter((source) => {
      const sourceState = state.sources[source];
      const key = `${state.requestId}:${source}`;
      return sourceState && (sourceState.hasMore || sourceState.error) && !inFlight.current.has(key);
    });
    if (!sources.length) return;
    sources.forEach((source) => inFlight.current.add(`${state.requestId}:${source}`));
    if (append) setLoadingMore(true);
    else setLoading(true);
    if (!append) setError(null);

    const results = await Promise.allSettled(sources.map(async (source): Promise<DirectoryPage> => {
      const page = (state.sources[source]?.page ?? 0) + 1;
      const search = state.query ? { [source]: state.query } : {};
      const response = await userService.getDosen({
        ...search,
        ...serializeDirectoryFilter(filterRef.current),
        page,
        per_page: PAGE_SIZE,
      });
      return { source, items: response.users.map(publicLecturer), page: response.meta.page, totalPages: response.meta.total_pages };
    }));
    sources.forEach((source) => inFlight.current.delete(`${state.requestId}:${source}`));

    if (stateRef.current.requestId === state.requestId) {
      const pages = results.flatMap((result) => result.status === 'fulfilled' ? [result.value] : []);
      const failed = sources.filter((_, index) => results[index].status === 'rejected');
      setDirectory((current) => mergeDirectoryPage(current, state.requestId, pages, failed));
      if (!pages.length && !state.items.length && !append) {
        const cause = results.find((result) => result.status === 'rejected');
        setError(cause?.status === 'rejected' && cause.reason instanceof Error ? cause.reason.message : 'Direktori Dosen gagal dimuat.');
      }
      setLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = resetDirectoryState(stateRef.current, query);
      stateRef.current = next;
      setDirectory(next);
      void load(next);
    }, 300);
    return () => clearTimeout(timer);
  }, [load, query]);

  const refresh = () => {
    const next = resetDirectoryState(stateRef.current, query);
    stateRef.current = next;
    setDirectory(next);
    setRefreshing(true);
    void load(next);
  };

  const loadMore = () => {
    if (!loading && !loadingMore) void load(stateRef.current, true);
  };

  const openFilter = () => {
    setDraftFilter(createFilterDraft(appliedFilter));
    setFilterVisible(true);
  };

  const applyFilter = () => {
    const nextFilter = applyFilterDraft(draftFilter);
    setAppliedFilter(nextFilter);
    filterRef.current = nextFilter;
    setFilterVisible(false);
    const next = resetDirectoryState(stateRef.current, query);
    stateRef.current = next;
    setDirectory(next);
    void load(next);
  };

  const header = (
    <View className="px-5 pb-6 pt-4">
      <AppText variant="headline-bold" className="text-3xl">Temukan Pakar</AppText>
      <AppText className="mt-2 leading-6 text-on-surface-variant">
        Temukan dosen berdasarkan nama atau bidang keahlian di Universitas Andalas.
      </AppText>
      <View className="mt-5">
        <SearchField placeholder="Cari nama atau keahlian" value={query} onChangeText={setQuery} />
      </View>
      <Pressable accessibilityRole="button" onPress={openFilter} className="mt-3 h-12 items-center justify-center rounded-xl border border-primary">
        <AppText variant="body-bold" className="text-primary">Filter Akademik ({activeFilterCount(appliedFilter)} aktif)</AppText>
      </Pressable>
    </View>
  );

  const filtered = activeFilterCount(appliedFilter) > 0;
  const body = loading && !directory.items.length
    ? <>{header}<WorkLoading label="Memuat dosen…" /></>
    : error && !directory.items.length
      ? <>{header}<WorkError message={error} onRetry={refresh} /></>
      : null;

  return (
    <SafeAreaContainer>
      <AppBar title="Direktori Dosen" onBack={() => router.back()} />
      {body ?? <FlatList
        data={directory.items}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={header}
        contentContainerStyle={{ paddingBottom: 32 }}
        ItemSeparatorComponent={() => <View className="h-4" />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} colors={['#018737']} />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        renderItem={({ item }) => <LecturerCard lecturer={item} />}
        ListEmptyComponent={<WorkEmpty title={query.trim() || filtered ? 'Dosen tidak ditemukan' : 'Direktori Dosen kosong'} description={filtered ? 'Coba ubah atau reset filter akademik.' : query.trim() ? 'Coba nama atau bidang keahlian lain.' : 'Belum ada Dosen yang dapat ditampilkan.'} icon="account-search-outline" />}
        ListFooterComponent={loadingMore ? <ActivityIndicator className="my-6" color="#018737" /> : Object.values(directory.sources).some((source) => source.error) ? <WorkError className="py-5" message="Sebagian hasil gagal dimuat." onRetry={loadMore} /> : null}
      />}
      <DirectoryFilterModal
        visible={filterVisible}
        draft={draftFilter}
        onDraftChange={setDraftFilter}
        onClose={() => setFilterVisible(false)}
        onApply={applyFilter}
      />
    </SafeAreaContainer>
  );
}

function LecturerCard({ lecturer }: { lecturer: LecturerDirectoryItem }) {
  return (
    <View className="mx-5 rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-5 shadow-ambient">
      <View className="flex-row gap-4">
        <Avatar uri={lecturer.image ?? undefined} label={lecturer.name} size={64} />
        <View className="flex-1">
          <AppText variant="headline-bold" className="text-lg">{lecturer.name}</AppText>
          <AppText variant="small" className="mt-1">{lecturer.faculty}</AppText>
          <AppText variant="label" className="mt-1 text-primary">{lecturer.program}</AppText>
        </View>
      </View>
      {lecturer.bio ? <AppText variant="small" className="mt-4 leading-5">{lecturer.bio}</AppText> : null}
      <Link href={{ pathname: '/dosen/[id]', params: { id: lecturer.id } }} asChild>
        <Pressable className="mt-5 h-12 items-center justify-center rounded-xl bg-primary active:opacity-80">
          <AppText variant="body-bold" className="text-on-primary">Lihat Profil</AppText>
        </Pressable>
      </Link>
    </View>
  );
}
