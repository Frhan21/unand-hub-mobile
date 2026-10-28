import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar, SearchField } from '@/components/ui/blocks';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { MockTag } from '@/features/post-login/components/mock-tag';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { WorkHeader } from '@/features/post-login/components/work-header';
import { filterConversations } from '@/features/post-login/model/chat';
import { conversations } from '@/mocks/data';

/**
 * Daftar percakapan fixture. Pencarian bekerja lokal terhadap nama dan
 * preview; hanya percakapan 1:1 (grup menunggu CHAT-01). Unread badge di
 * sini terpisah dari unread inbox notifikasi.
 */
export default function ChatScreen() {
  const { role } = useAuthSession();
  const [query, setQuery] = useState('');
  const shown = filterConversations(conversations, query);

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />

      <WorkHeader title="Pesan" subtitle="Koordinasi dengan dosen dan mitra" role={role}>
        <View className="flex-row items-center gap-3">
          <MockTag label="Contoh percakapan · belum tersinkron" />
        </View>
      </WorkHeader>

      <ScreenScroll contentClassName="px-5 pb-32 pt-5">
        <SearchField placeholder="Cari percakapan" value={query} onChangeText={setQuery} />

        {shown.length === 0 ? (
          <WorkEmpty
            title="Percakapan tidak ditemukan"
            description="Cari dengan nama atau kata kunci lain."
            icon="message-text-outline"
            actionLabel="Reset pencarian"
            onAction={() => setQuery('')}
          />
        ) : (
          <View className="mt-5 overflow-hidden rounded-2xl border border-outline-variant/50 bg-surface-container-lowest shadow-ambient">
            {shown.map((item, index) => (
              <Link key={item.id} href={{ pathname: '/chat/[id]', params: { id: item.id } }} asChild>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Buka percakapan dengan ${item.name}${item.unread > 0 ? `, ${item.unread} pesan belum dibaca` : ''}`}
                  className={`flex-row gap-3 px-4 py-4 active:bg-surface-container-low ${index < shown.length - 1 ? 'border-b border-outline-variant/20' : ''}`}
                >
                  <Avatar uri={item.image ?? undefined} label={item.name} size={54} />
                  <View className="flex-1">
                    <View className="flex-row items-start justify-between gap-2">
                      <AppText variant="body-bold" className="flex-1" numberOfLines={1}>
                        {item.name}
                      </AppText>
                      <AppText variant="small">{item.time}</AppText>
                    </View>
                    <View className="mt-1 flex-row items-center gap-2">
                      <AppText variant="small" className="flex-1 leading-5" numberOfLines={2}>
                        {item.preview}
                      </AppText>
                      {item.unread > 0 ? (
                        <View className="h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1">
                          <AppText variant="small" className="font-body-bold text-on-primary">
                            {item.unread}
                          </AppText>
                        </View>
                      ) : null}
                    </View>
                  </View>
                </Pressable>
              </Link>
            ))}
          </View>
        )}

        <AppText variant="small" className="mt-4 leading-5 text-on-surface-variant">
          Percakapan masih contoh — kirim dan terima pesan live menyusul setelah Chat API disetujui.
        </AppText>
      </ScreenScroll>
    </View>
  );
}
