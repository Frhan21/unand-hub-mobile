import { router } from 'expo-router';
import { View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { StatusBadge } from '@/components/ui/blocks';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';

export default function SubmissionDetailScreen() {
  return (
    <SafeAreaContainer><AppBar title="Detail Submission" onBack={() => router.back()} /><ScreenScroll contentClassName="px-5 pb-8 pt-6">
      <View className="rounded-xl bg-surface-container-lowest p-5 shadow-ambient"><View className="flex-row items-start justify-between gap-3"><View className="flex-1"><StatusBadge status="submitted" label="Menunggu Tinjauan" /><AppText variant="headline-bold" className="mt-4 text-2xl">Sistem Irigasi Pintar untuk Lembah Anai</AppText></View><Icon name="dots-horizontal" /></View><AppText variant="small" className="mt-3">Dikirim 24 Oktober 2024 · SUB-2024-0142</AppText></View>
      <View className="mt-5 rounded-xl bg-surface-container-low p-5"><Info label="Dosen Tujuan" value="Dr. Aris Purwanto" /><Info label="Kategori" value="Smart Irrigation Systems" /><Info label="Lokasi" value="Lembah Anai, Sumatera Barat" /><Info label="Estimasi Dana" value="Rp25.000.000" last /></View>
      <AppText variant="headline-bold" className="mb-3 mt-7 text-xl">Permasalahan</AppText><AppText className="leading-7 text-on-surface-variant">Kelompok tani membutuhkan sistem irigasi berbasis sensor untuk mengurangi pemborosan air saat musim kemarau dan menjaga kelembapan tanah secara konsisten.</AppText>
      <AppText variant="headline-bold" className="mb-3 mt-7 text-xl">Lampiran</AppText><View className="flex-row items-center gap-3 rounded-xl bg-surface-container-lowest p-4 shadow-ambient"><Icon name="file-pdf-box" color="#ba1a1a" size={30} /><View className="flex-1"><AppText variant="body-bold">Proposal_Awal_Irigasi.pdf</AppText><AppText variant="small" className="mt-1">1.8 MB · PDF</AppText></View><Icon name="download-outline" /></View>
      <View className="mt-7 rounded-xl bg-tertiary/20 p-4"><View className="flex-row gap-3"><Icon name="clock-outline" color="#b45309" /><AppText variant="small" className="flex-1 leading-5">Pengajuan sedang menunggu keputusan dosen. Anda dapat membatalkannya selama status masih submitted.</AppText></View></View>
      <Button variant="danger" className="mt-5">Batalkan Pengajuan</Button>
    </ScreenScroll></SafeAreaContainer>
  );
}
function Info({ label, value, last }: { label: string; value: string; last?: boolean }) { return <View className={`py-3 ${last ? '' : 'border-b border-outline-variant/20'}`}><AppText variant="small">{label}</AppText><AppText variant="body-bold" className="mt-1">{value}</AppText></View>; }
