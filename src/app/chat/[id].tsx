import { router, useLocalSearchParams } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/blocks';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { conversations } from '@/mocks/data';

/** Pesan fixture — teks saja: lampiran dan receipt tidak ditawarkan
 * sebagai fitur live sampai Chat API (CHAT-01) disetujui. */
const messages = [
  { id: '1', mine: false, time: '10:45', text: 'Selamat pagi. Mengenai proposal irigasi pintar, tolong revisi bagian metodologi. Referensi tahun 2020 ke bawah perlu diperbarui.' },
  { id: '2', mine: true, time: '10:52', text: 'Baik, Pak. Saya akan mencari referensi jurnal terbaru 2021–2024 untuk menggantikan sitasi lama.' },
  { id: '3', mine: false, time: '11:05', text: 'Coba cek publikasi terbaru dari jurnal pertanian presisi — biasanya banyak studi kasus sensor tanah.' },
];

export default function ChatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const conversation = conversations.find((item) => item.id === id);

  if (!conversation) {
    return (
      <SafeAreaContainer>
        <WorkEmpty
          title="Percakapan tidak ditemukan"
          description="Percakapan mungkin sudah tidak tersedia."
          icon="message-text-outline"
          actionLabel="Kembali"
          onAction={() => router.back()}
        />
      </SafeAreaContainer>
    );
  }

  return (
    <SafeAreaContainer>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Header tanpa presence ("Online") dan tanpa tombol panggilan —
            capability tersebut nonaktif sampai CHAT-01 disetujui. */}
        <View className="h-16 flex-row items-center border-b border-outline-variant/20 bg-surface-container-lowest px-3">
          <Pressable accessibilityRole="button" accessibilityLabel="Kembali" className="h-12 w-12 items-center justify-center" onPress={() => router.back()}>
            <Icon name="arrow-left" size={24} />
          </Pressable>
          <Avatar uri={conversation.image ?? undefined} label={conversation.name} size={42} />
          <View className="ml-3 flex-1">
            <AppText variant="body-bold" numberOfLines={1}>
              {conversation.name}
            </AppText>
            <AppText variant="small">Percakapan contoh</AppText>
          </View>
        </View>

        <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, gap: 14 }}>
          <View className="items-center">
            <View className="rounded-full bg-surface-container-high px-3 py-1">
              <AppText variant="small">Hari ini</AppText>
            </View>
          </View>
          {messages.map((message) => (
            <Bubble key={message.id} {...message} />
          ))}
          <AppText variant="small" className="self-center px-6 text-center leading-5 text-on-surface-variant">
            Percakapan hanya contoh visual. Pengiriman pesan live, lampiran, dan indikator mengetik menyusul setelah Chat API disetujui.
          </AppText>
        </ScrollView>

        {/* Composer non-live: input dan kirim dinonaktifkan dengan penjelasan
            — bukan control inert yang tampak aktif. */}
        <View className="border-t border-outline-variant/20 bg-surface-container-lowest p-3">
          <View className="mb-2 flex-row items-center gap-2 rounded-xl bg-tertiary/20 px-3 py-2">
            <Icon name="information-outline" size={18} color="#746300" />
            <AppText variant="small" className="flex-1 leading-5">
              Chat live belum aktif — pesan belum dapat dikirim.
            </AppText>
          </View>
          <View className="flex-row items-end gap-2">
            <View
              accessibilityRole="text"
              accessibilityLabel="Kotak tulis pesan nonaktif"
              accessibilityState={{ disabled: true }}
              className="min-h-12 flex-1 justify-center rounded-md border border-outline-variant/50 bg-surface-container-low px-4 py-3 opacity-60"
            >
              <AppText className="text-on-surface-variant">Tulis pesan…</AppText>
            </View>
            <View
              accessibilityRole="button"
              accessibilityLabel="Kirim pesan nonaktif"
              accessibilityState={{ disabled: true }}
              className="h-12 w-12 items-center justify-center rounded-full bg-primary opacity-40"
            >
              <Icon name="send" color="#ffffff" size={20} />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaContainer>
  );
}

function Bubble({ mine, time, text }: { mine: boolean; time: string; text: string }) {
  return (
    <View
      className={`max-w-[86%] rounded-2xl p-4 ${mine ? 'ml-auto rounded-br-sm bg-primary' : 'mr-auto rounded-bl-sm bg-surface-container-lowest shadow-ambient'}`}
    >
      <AppText className={mine ? 'text-on-primary' : undefined}>{text}</AppText>
      {/* Waktu saja — tanpa centang terkirim/dibaca (readReceipts: false). */}
      <AppText variant="small" className={`mt-2 self-end ${mine ? 'text-on-primary-container' : ''}`}>
        {time}
      </AppText>
    </View>
  );
}
