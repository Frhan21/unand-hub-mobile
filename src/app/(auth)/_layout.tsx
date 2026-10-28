import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View } from 'react-native';

import { SessionGate } from '@/features/post-login/components/session-gate';

/**
 * Alur autentikasi: seluruh layar membuka dengan kanvas "Warisan Andalas"
 * (gelap) — status bar light agar menyatu; bagian bawah tiap layar berisi
 * sheet terang milik layar itu sendiri. Gate mengarahkan pengguna yang
 * sudah masuk langsung ke shell utama.
 */
export default function AuthLayout() {
  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-[#012A12]">
      <StatusBar style="light" />
      <View className="flex-1">
        <SessionGate allow="unauthenticated">
          <Slot />
        </SessionGate>
      </View>
    </SafeAreaView>
  );
}
