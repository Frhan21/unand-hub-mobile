import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';

export default function NewSubmissionScreen() {
  const { dosen = 'Dr. Aris Purwanto' } = useLocalSearchParams<{ dosen?: string }>();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  return (
    <SafeAreaContainer><AppBar title="Ajukan Permasalahan" onBack={() => router.back()} /><ScreenScroll contentClassName="px-5 pb-8">
      <View className="mb-6 rounded-xl bg-primary-fixed/20 p-4"><View className="flex-row items-center gap-3"><View className="h-11 w-11 items-center justify-center rounded-xl bg-primary"><Icon name="account-tie-outline" color="#ffffff" /></View><View className="flex-1"><AppText variant="small">Dosen tujuan</AppText><AppText variant="body-bold" className="mt-1">{dosen}</AppText><AppText variant="small">Pakar pertanian berkelanjutan</AppText></View></View></View>
      <Field label="Judul Pengajuan"><TextInput value={title} onChangeText={setTitle} placeholder="Contoh: Sistem irigasi hemat air" className="h-13 rounded-xl bg-surface-container-low px-4 font-body text-on-surface" /></Field>
      <Field label="Kategori"><Pressable className="h-13 flex-row items-center justify-between rounded-xl bg-surface-container-low px-4"><AppText>Smart Irrigation Systems</AppText><Icon name="chevron-down" /></Pressable></Field>
      <Field label="Lokasi Kegiatan"><View className="h-13 flex-row items-center gap-3 rounded-xl bg-surface-container-low px-4"><Icon name="map-marker-outline" /><TextInput className="flex-1 font-body text-on-surface" placeholder="Kabupaten / kota" /></View></Field>
      <Field label="Deskripsi Permasalahan"><TextInput value={description} onChangeText={setDescription} multiline textAlignVertical="top" placeholder="Ceritakan kondisi, kebutuhan, dan dampak yang diharapkan..." className="min-h-32 rounded-xl bg-surface-container-low p-4 font-body text-on-surface" /></Field>
      <View className="flex-row gap-3"><View className="flex-1"><Field label="Estimasi Dana"><TextInput keyboardType="number-pad" placeholder="Rp 0" className="h-13 rounded-xl bg-surface-container-low px-4 font-body text-on-surface" /></Field></View><View className="flex-1"><Field label="Perkiraan Waktu"><View className="h-13 flex-row items-center gap-2 rounded-xl bg-surface-container-low px-3"><Icon name="calendar-outline" size={19} /><AppText variant="small">3 bulan</AppText></View></Field></View></View>
      <View className="mb-6 rounded-xl bg-blue-50 p-4"><View className="flex-row gap-3"><Icon name="information-outline" color="#2563eb" /><AppText variant="small" className="flex-1 leading-5">Pengajuan akan ditinjau oleh dosen tujuan. Pastikan informasi sudah akurat sebelum dikirim.</AppText></View></View>
      <Button size="lg" disabled={!title || !description} onPress={() => router.replace({ pathname: '/submission/[id]', params: { id: 'sub-irigasi' } })}>Kirim Pengajuan</Button>
    </ScreenScroll></SafeAreaContainer>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) { return <View className="mb-5"><AppText variant="body-bold" className="mb-2 text-sm">{label}</AppText>{children}</View>; }
