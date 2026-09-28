import { router } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';

// Loading pemulihan session (/auth/me) — placeholder sebelum fase API.
export default function LoadingSessionScreen() {
  return (
    <SafeAreaContainer>
      <View className="flex-1 items-center justify-between bg-primary px-8 pb-10 pt-28">
        <View className="items-center">
          <View className="h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-white/15">
            <Icon name="school-outline" size={52} color="#ffffff" />
          </View>
          <AppText variant="title" className="mt-7 text-on-primary">
            Unand Hub
          </AppText>
          <AppText className="mt-2 text-center text-on-primary-container">
            Kolaborasi kampus dan mitra untuk dampak yang lebih luas.
          </AppText>
        </View>
        <View className="w-full items-center gap-5">
          <ActivityIndicator color="#ffffff" />
          <AppText variant="small" className="uppercase tracking-[3px] text-on-primary-container">
            Menyiapkan aplikasi
          </AppText>
          <Button className="w-full bg-white" onPress={() => router.replace('/(auth)/sign-in')}>
            <AppText variant="body-bold" className="text-primary">Lihat Tampilan</AppText>
          </Button>
        </View>
      </View>
    </SafeAreaContainer>
  );
}
