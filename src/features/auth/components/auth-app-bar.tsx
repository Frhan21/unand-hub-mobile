import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

import { AUTH_APP_BAR_GUTTER } from '@/features/post-login/model/layout-frame';

import { HeritageColors } from '../heritage-colors';

export interface AuthAppBarProps {
  title?: string;
  stepLabel?: string;
  onBack?: () => void;
  className?: string;
}

/**
 * App bar khusus alur autentikasi: band "Warisan Andalas" dengan gradient
 * gelap, tombol kembali frosted, dan badge langkah ber-tint emas.
 * Komponen `AppBar` global tidak diubah karena dipakai layar lain.
 */
export function AuthAppBar({ title, stepLabel, onBack, className }: AuthAppBarProps) {
  return (
    <LinearGradient
      className={cn(className)}
      colors={[HeritageColors.canvasTop, HeritageColors.canvasMid]}
      locations={[0, 1]}
    >
      {/* Pendaran emas kecil di sudut band — gema pelita. */}
      <View pointerEvents="none" style={styles.bandGlow} />

      {/* Gunakan style pada View native agar gutter konsisten di Android. */}
      <View style={{ paddingHorizontal: AUTH_APP_BAR_GUTTER }}>
        <View className="h-16 flex-row items-center">
          <View className="w-14 items-start">
            {onBack ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Kembali"
                hitSlop={8}
                onPress={onBack}
                className="h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 active:bg-white/20"
              >
                <Icon name="arrow-left" size={22} color="#FFFFFF" />
              </Pressable>
            ) : null}
          </View>

          <Text numberOfLines={1} className="flex-1 text-center font-headline-bold text-base tracking-tight text-white">
            {title ?? ''}
          </Text>

          <View className="w-14 items-end">
            {stepLabel ? (
              <View className="rounded-full border border-[#E7C65F]/30 bg-[#E7C65F]/15 px-2.5 py-1">
                <Text className="font-body-bold text-[11px] text-[#E7C65F]">{stepLabel}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  bandGlow: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 9999,
    top: -90,
    right: -36,
    backgroundColor: 'rgba(231, 198, 95, 0.1)',
  },
});
