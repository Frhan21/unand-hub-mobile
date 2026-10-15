import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/blocks';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { images } from '@/mocks/data';

const messages = [
  { id: '1', mine: false, time: '10:45', text: 'Selamat pagi. Mengenai proposal “AI for Sustainable Agriculture”, tolong revisi bagian metodologi. Referensi tahun 2020 ke bawah perlu diperbarui.' },
  { id: '2', mine: true, time: '10:52', text: 'Baik Pak Budi. Saya akan mencari referensi jurnal terbaru 2021–2024 untuk menggantikan sitasi lama.' },
  { id: '3', mine: false, time: '11:05', text: 'Coba cek publikasi terbaru dari IEEE Transactions on AgriFood Electronics atau Journal of Precision Agriculture.' },
];

export default function ChatDetailScreen() {
  return (
    <SafeAreaContainer>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View className="h-16 flex-row items-center border-b border-outline-variant/20 bg-surface-container-lowest px-3">
          <Pressable accessibilityLabel="Kembali" className="h-12 w-12 items-center justify-center" onPress={() => router.back()}><Icon name="arrow-left" size={24} /></Pressable>
          <Avatar uri={images.dosenDetail} label="Dr Budi" size={42} />
          <View className="ml-3 flex-1"><AppText variant="body-bold">Dr. Budi Santoso</AppText><AppText variant="small" className="text-primary">Online</AppText></View>
          <Pressable accessibilityLabel="Panggil" className="h-12 w-12 items-center justify-center"><Icon name="phone-outline" /></Pressable>
        </View>
        <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, gap: 14 }}>
          <View className="items-center"><View className="rounded-full bg-surface-container-high px-3 py-1"><AppText variant="small">Hari ini</AppText></View></View>
          {messages.map((message) => <Bubble key={message.id} {...message} />)}
          <View className="ml-auto max-w-[86%] rounded-2xl rounded-br-sm bg-primary p-4"><View className="mb-3 flex-row items-center gap-3 rounded-xl bg-white/15 p-3"><Icon name="file-pdf-box" color="#ffffff" size={28} /><View className="flex-1"><AppText variant="body-bold" className="text-on-primary" numberOfLines={1}>Draft_Revisi_Metodologi_v2.pdf</AppText><AppText variant="small" className="text-on-primary-container">2.4 MB · PDF</AppText></View></View><AppText className="text-on-primary">Terima kasih arahannya, Pak. Ini draft revisi terbaru, mohon koreksinya.</AppText><AppText variant="small" className="mt-2 self-end text-on-primary-container">11:30 ✓✓</AppText></View>
        </ScrollView>
        <View className="flex-row items-end gap-2 border-t border-outline-variant/20 bg-surface-container-lowest p-3"><Pressable accessibilityLabel="Lampiran" className="h-12 w-12 items-center justify-center"><Icon name="paperclip" /></Pressable><TextInput accessibilityLabel="Tulis pesan" multiline scrollEnabled placeholder="Tulis pesan..." className="max-h-32 min-h-12 flex-1 rounded-md border border-outline-variant/50 bg-surface-container-lowest px-4 py-3 font-body text-on-surface" /><Pressable accessibilityLabel="Kirim pesan" className="h-12 w-12 items-center justify-center rounded-full bg-primary active:opacity-80"><Icon name="send" color="#ffffff" size={20} /></Pressable></View>
      </KeyboardAvoidingView>
    </SafeAreaContainer>
  );
}

function Bubble({ mine, time, text }: { mine: boolean; time: string; text: string }) {
  return <View className={`max-w-[86%] rounded-2xl p-4 ${mine ? 'ml-auto rounded-br-sm bg-primary' : 'mr-auto rounded-bl-sm bg-surface-container-lowest shadow-ambient'}`}><AppText className={mine ? 'text-on-primary' : undefined}>{text}</AppText><AppText variant="small" className={`mt-2 self-end ${mine ? 'text-on-primary-container' : ''}`}>{time}{mine ? '  ✓✓' : ''}</AppText></View>;
}
