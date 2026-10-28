import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { ActivityIndicator, Pressable, RefreshControl, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { MockTag } from '@/features/post-login/components/mock-tag';
import { WorkEmpty, WorkError } from '@/features/post-login/components/work-states';
import { WorkHeader } from '@/features/post-login/components/work-header';
import {
  filterNotifications,
  NOTIFICATION_FILTERS,
  notificationTargetAvailable,
  notificationTargetHref,
  paginateNotifications,
  unreadCount,
  type NotificationFilter,
  type NotificationItem,
} from '@/features/post-login/model/notifications';
import { notifications, submissions, projects, conversations } from '@/mocks/data';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 5;

const TARGET_INVENTORY = {
  submission: submissions.map((entry) => entry.id),
  project: projects.map((entry) => entry.id),
  conversation: conversations.map((entry) => entry.id),
};

const TARGET_ICON: Record<string, ComponentProps<typeof Icon>['name']> = {
  submission: 'file-document-outline',
  project: 'briefcase-outline',
  conversation: 'message-text-outline',
};

/**
 * Inbox notifikasi dari fixture: read/unread nyata secara lokal, filter
 * client-side yang benar-benar menyaring, pagination, serta guard target —
 * notifikasi tanpa target yang didukung tidak pernah menavigasi. Struktur
 * state (loading/refreshing/error) siap menerima API notifikasi.
 */
export default function NotificationsScreen() {
  const { role } = useAuthSession();
  const [readIds, setReadIds] = useState<Set<string>>(
    () => new Set(notifications.filter((entry) => entry.read).map((entry) => entry.id)),
  );
  const [filter, setFilter] = useState<NotificationFilter>('Semua');
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  const items: NotificationItem[] = notifications.map((entry) => ({
    ...entry,
    read: readIds.has(entry.id),
  }));
  const unread = unreadCount(items);
  const filtered = filterNotifications(items, filter);
  const visible = paginateNotifications(filtered, page, PAGE_SIZE);
  const hasMore = visible.length < filtered.length;

  const flash = (message: string) => {
    setNotice(message);
    timers.current.push(setTimeout(() => setNotice(null), 3200));
  };

  const markAllRead = () => {
    if (unread === 0) return;
    setReadIds(new Set(items.map((entry) => entry.id)));
    flash('Semua notifikasi ditandai dibaca.');
  };

  const openItem = (entry: NotificationItem) => {
    const href = notificationTargetHref(entry.target);
    if (!href || !notificationTargetAvailable(entry.target, TARGET_INVENTORY)) {
      // Target null/unsupported: pesan tanpa navigasi — tidak ada affordance
      // palsu menuju route yang tidak ada.
      flash('Tautan untuk notifikasi ini belum tersedia.');
      return;
    }
    setReadIds((current) => new Set(current).add(entry.id));
    router.push(href);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setError(null);
    try {
      // Saat API notifikasi aktif, refresh mengganti delay ini dengan
      // fetch nyata; catch di bawah menampilkan WorkError + retry.
      await new Promise((resolve) => setTimeout(resolve, 500));
      setPage(1);
    } catch {
      setError('Tidak dapat memuat notifikasi. Periksa koneksi Anda.');
    } finally {
      setRefreshing(false);
    }
  };

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      setPage((current) => current + 1);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />

      <WorkHeader title="Notifikasi" subtitle={unread > 0 ? `${unread} notifikasi belum dibaca` : 'Semua sudah dibaca'} role={role}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: unread === 0 }}
          disabled={unread === 0}
          onPress={markAllRead}
          className={cn(
            'self-start rounded-full px-4 py-2.5 active:opacity-80',
            unread > 0 ? 'bg-[#E7C65F]' : 'border border-white/30 bg-white/10',
          )}
        >
          <AppText variant="label" className={cn('font-body-bold', unread > 0 ? 'text-[#012A12]' : 'text-white/70')}>
            Tandai semua dibaca
          </AppText>
        </Pressable>
      </WorkHeader>

      <ScreenScroll
        contentClassName="px-5 pb-32 pt-5"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#018737" colors={['#018737']} />}
      >
        <MockTag className="mb-4" />

        {notice ? (
          <View accessibilityLiveRegion="polite" className="mb-4 flex-row items-center gap-3 rounded-xl bg-tertiary/20 p-4">
            <Icon name="information-outline" color="#746300" />
            <AppText variant="small" className="flex-1 leading-5">
              {notice}
            </AppText>
          </View>
        ) : null}

        {error ? (
          <WorkError message={error} onRetry={() => void onRefresh()} />
        ) : (
          <>
            {/* Filter lokal client-side — benar-benar menyaring fixture. */}
            <View className="flex-row flex-wrap gap-2">
              {NOTIFICATION_FILTERS.map((entry) => (
                <Chip key={entry} label={entry} selected={filter === entry} onPress={() => { setFilter(entry); setPage(1); }} />
              ))}
            </View>

            {filtered.length === 0 ? (
              <WorkEmpty
                title={filter === 'Belum dibaca' ? 'Tidak ada yang belum dibaca' : 'Belum ada notifikasi'}
                description={
                  filter === 'Belum dibaca'
                    ? 'Semua notifikasi sudah Anda baca.'
                    : 'Notifikasi pengajuan, project, dan pesan akan tampil di sini.'
                }
                icon="bell-outline"
              />
            ) : (
              <>
                <View className="mt-4 gap-3">
                  {visible.map((entry) => {
                    const icon = entry.target ? TARGET_ICON[entry.target.type] : 'bell-outline';
                    return (
                      <Pressable
                        key={entry.id}
                        accessibilityRole="button"
                        accessibilityLabel={`${entry.title}. ${entry.read ? 'Sudah dibaca' : 'Belum dibaca'}`}
                        onPress={() => openItem(entry)}
                        className={cn(
                          'flex-row gap-4 rounded-2xl border bg-surface-container-lowest p-4 shadow-ambient active:opacity-80',
                          entry.read ? 'border-outline-variant/40' : 'border-primary/30',
                        )}
                      >
                        <View
                          className={cn(
                            'h-11 w-11 items-center justify-center rounded-xl',
                            entry.read ? 'bg-surface-container-high' : 'bg-primary-fixed',
                          )}
                        >
                          <Icon name={icon ?? 'bell-outline'} size={22} color={entry.read ? '#506055' : '#018737'} />
                        </View>
                        <View className="flex-1">
                          <View className="flex-row items-center gap-2">
                            <AppText variant="body-bold" className="flex-1" numberOfLines={1}>
                              {entry.title}
                            </AppText>
                            {!entry.read ? <View className="h-2 w-2 rounded-full bg-primary" accessibilityLabel="Belum dibaca" /> : null}
                          </View>
                          <AppText variant="small" className="mt-1 leading-5" numberOfLines={2}>
                            {entry.body}
                          </AppText>
                          <AppText variant="small" className={cn('mt-2', entry.read ? 'text-on-surface-variant' : 'font-body-bold text-primary')}>
                            {entry.time}
                          </AppText>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>

                {hasMore ? (
                  <Pressable
                    accessibilityRole="button"
                    disabled={loadingMore}
                    onPress={loadMore}
                    className="mt-4 min-h-12 flex-row items-center justify-center gap-2 rounded-xl border border-outline-variant/50 bg-surface-container-lowest active:opacity-75"
                  >
                    {loadingMore ? <ActivityIndicator size="small" color="#018737" /> : null}
                    <AppText variant="body-bold" className="text-primary">
                      {loadingMore ? 'Memuat…' : `Muat lebih banyak (${filtered.length - visible.length} lagi)`}
                    </AppText>
                  </Pressable>
                ) : null}
              </>
            )}
          </>
        )}
      </ScreenScroll>
    </View>
  );
}

function Chip({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={cn(
        'h-10 items-center justify-center rounded-full border px-4 active:opacity-75',
        selected ? 'border-primary bg-primary' : 'border-outline-variant/30 bg-surface-container-low',
      )}
      onPress={onPress}
    >
      <AppText variant="label" className={selected ? 'text-on-primary' : 'text-on-surface'}>
        {label}
      </AppText>
    </Pressable>
  );
}
