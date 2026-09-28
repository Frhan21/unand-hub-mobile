import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { SafeAreaContainer } from '@/components/ui/safe-area-container';

export default function AuthLayout() {
  return (
    <SafeAreaContainer>
      <StatusBar style="dark" />
      <View className="flex-1 bg-background">
        <Slot />
      </View>
    </SafeAreaContainer>
  );
}
