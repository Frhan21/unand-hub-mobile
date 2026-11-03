import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import {
  type AcademicSelection,
  type DirectoryFilter,
  resetFilterDraft,
} from '@/features/post-login/model/directory-filter';
import { academicService } from '@/services/academic/academic-service';

type PickerKind = 'faculty' | 'studyProgram';
type Option = AcademicSelection;
const PAGE_SIZE = 10;

function AcademicPicker({ kind, selected, onSelect }: {
  kind: PickerKind;
  selected: Option | null;
  onSelect: (option: Option | null) => void;
}) {
  const label = kind === 'faculty' ? 'Fakultas' : 'Program Studi';
  const [query, setQuery] = useState('');
  const [options, setOptions] = useState<Option[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const requestId = useRef(0);
  const inFlight = useRef(false);
  const failedPage = useRef<number | null>(null);

  const load = useCallback(async (search: string, nextPage: number, append: boolean) => {
    if (inFlight.current) return;
    inFlight.current = true;
    const id = ++requestId.current;
    setLoading(true);
    setError(false);
    try {
      const params = { search: search.trim() || undefined, page: nextPage, per_page: PAGE_SIZE };
      const result = kind === 'faculty'
        ? await academicService.getFaculties(params).then((response) => ({ items: response.faculties, meta: response.meta }))
        : await academicService.getStudyPrograms(params).then((response) => ({ items: response.study_programs, meta: response.meta }));
      if (id !== requestId.current) return;
      const mapped = result.items.map((item) => ({ id: item.id, label: item.name }));
      setOptions((current) => append
        ? [...new Map([...current, ...mapped].map((item) => [item.id, item])).values()]
        : mapped);
      setPage(result.meta.page);
      setHasMore(result.meta.page < result.meta.total_pages);
      failedPage.current = null;
    } catch {
      if (id === requestId.current) {
        failedPage.current = nextPage;
        setError(true);
      }
    } finally {
      inFlight.current = false;
      if (id === requestId.current) setLoading(false);
    }
  }, [kind]);

  useEffect(() => {
    requestId.current += 1;
    inFlight.current = false;
    failedPage.current = null;
    const timer = setTimeout(() => {
      setOptions([]);
      setPage(0);
      setHasMore(true);
      void load(query, 1, false);
    }, 300);
    return () => clearTimeout(timer);
  }, [load, query]);

  const loadMore = () => {
    if (!loading && !error && hasMore) void load(query, page + 1, true);
  };

  return (
    <View className="mt-5">
      <AppText variant="body-bold">{label}</AppText>
      <TextInput
        accessibilityLabel={`Cari ${label}`}
        placeholder={`Cari ${label.toLowerCase()}`}
        value={query}
        onChangeText={setQuery}
        className="mt-2 h-12 rounded-xl border border-outline-variant bg-surface-container-lowest px-4 text-on-surface"
      />
      {selected ? (
        <Pressable accessibilityRole="button" onPress={() => onSelect(null)} className="mt-2 min-h-12 flex-row items-center justify-between rounded-xl bg-primary-container px-4">
          <AppText className="flex-1" variant="body-bold">{selected.label}</AppText>
          <AppText variant="label">Hapus</AppText>
        </Pressable>
      ) : null}
      <FlatList
        data={options}
        keyExtractor={(item) => item.id}
        className="mt-2 max-h-44"
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="radio"
            accessibilityState={{ selected: selected?.id === item.id }}
            onPress={() => onSelect(item)}
            className="min-h-12 justify-center border-b border-outline-variant/50 px-3">
            <AppText>{item.label}</AppText>
          </Pressable>
        )}
        ListEmptyComponent={!loading ? <AppText className="py-4 text-center text-on-surface-variant">{error ? `Gagal memuat ${label.toLowerCase()}.` : `${label} tidak ditemukan.`}</AppText> : null}
        ListFooterComponent={loading ? <ActivityIndicator className="my-3" color="#018737" /> : error ? (
          <Pressable accessibilityRole="button" onPress={() => void load(query, failedPage.current ?? 1, (failedPage.current ?? 1) > 1)} className="min-h-12 items-center justify-center">
            <AppText variant="body-bold" className="text-primary">Coba lagi</AppText>
          </Pressable>
        ) : !hasMore && options.length ? <AppText className="py-3 text-center text-on-surface-variant">Semua opsi sudah dimuat</AppText> : null}
      />
    </View>
  );
}

export function DirectoryFilterModal({ visible, draft, onDraftChange, onClose, onApply }: {
  visible: boolean;
  draft: DirectoryFilter;
  onDraftChange: (draft: DirectoryFilter) => void;
  onClose: () => void;
  onApply: () => void;
}) {
  const insets = useSafeAreaInsets();
  if (!visible) return null;
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1 justify-end">
        <Pressable accessibilityLabel="Tutup filter" onPress={onClose} className="absolute inset-0 bg-black/40" />
        <View className="max-h-[92%] rounded-t-3xl bg-surface px-5 pt-4" style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 12 }}>
          <View className="flex-row items-center justify-between">
            <AppText variant="headline-bold" className="text-xl">Filter Akademik</AppText>
            <Pressable accessibilityRole="button" accessibilityLabel="Tutup" onPress={onClose} className="h-12 min-w-12 items-center justify-center"><AppText className="text-2xl">×</AppText></Pressable>
          </View>
          <AcademicPicker kind="faculty" selected={draft.faculty} onSelect={(faculty) => onDraftChange({ ...draft, faculty })} />
          <AcademicPicker kind="studyProgram" selected={draft.studyProgram} onSelect={(studyProgram) => onDraftChange({ ...draft, studyProgram })} />
          <View className="mt-5 flex-row gap-3">
            <Pressable accessibilityRole="button" onPress={() => onDraftChange(resetFilterDraft())} className="h-12 flex-1 items-center justify-center rounded-xl border border-primary"><AppText variant="body-bold" className="text-primary">Reset</AppText></Pressable>
            <Pressable accessibilityRole="button" onPress={onApply} className="h-12 flex-[2] items-center justify-center rounded-xl bg-primary"><AppText variant="body-bold" className="text-on-primary">Terapkan Filter</AppText></Pressable>
          </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
