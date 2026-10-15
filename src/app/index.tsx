import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';

// Loading pemulihan session (/auth/me) — placeholder sebelum fase API.
export default function LoadingSessionScreen() {
  return (
    <SafeAreaContainer>
      <View className="flex-1 items-center justify-between bg-primary px-8 pb-10 pt-28">
        <View className="items-center">
          <View className="h-28 w-28 items-center justify-center rounded-3xl bg-white p-3">
            <Image
              source={require('../../assets/images/Logo ptnbh.png')}
              contentFit="contain"
              style={{ width: 88, height: 98 }}
            />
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
