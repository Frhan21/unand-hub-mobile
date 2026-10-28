import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { HeritageColors } from '@/features/auth/heritage-colors';
import { WORKSPACE_GUTTER, workHeaderChromeStyle } from '@/features/post-login/model/layout-frame';
import { cn } from '@/lib/utils';
import type { AuthRole } from '@/services/auth-service';

export interface WorkHeaderProps {
  title: string;
  subtitle?: string;
  /** Peran dari sesi — menentukan label badge konteks. */
  role: AuthRole;
  /** Slot konten tambahan di bawah judul (mis. kartu aksi prioritas). */
  children?: ReactNode;
  /** Bila false, header tidak menambahkan safe-area atas — dipakai saat
   * AppBar atau elemen lain sudah menutup area status bar. */
  insetTop?: boolean;
  className?: string;
}

const ROLE_LABEL: Record<AuthRole, string> = {
  mitra: 'Mitra',
  dosen: 'Dosen',
};

/**
 * Band identitas "Heritage fungsional" untuk layar kerja: gradient hijau
 * yang ringkas + badge peran emas. Kontras emas di kanvas gelap ≈10:1.
 * Menangani safe area status bar sendiri sehingga bisa dipakai sebagai
 * header fixed maupun elemen pertama dalam scroll. Sisa layar tetap
 * permukaan terang — gradient hanya milik band ini dan priority/empty
 * state, bukan seluruh workspace.
 */
export function WorkHeader({ title, subtitle, role, children, insetTop = true, className }: WorkHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[HeritageColors.canvasTop, HeritageColors.canvasMid]}
      style={{ paddingTop: insetTop ? insets.top + 16 : 20, ...workHeaderChromeStyle() }}
      className={cn(className)}
    >
      {/* Frame berada pada View native biasa. NativeWind tidak selalu
          menginteropsikan className ke komponen LinearGradient di Android. */}
      <View style={{ paddingHorizontal: WORKSPACE_GUTTER }} className="pb-6">
        <View className="flex-row items-start justify-between gap-4">
          <View className="min-w-0 flex-1">
            <AppText variant="headline-bold" className="text-[26px] leading-8 text-white">
              {title}
            </AppText>
            {subtitle ? (
              <AppText className="mt-1.5 font-body text-[14px] leading-5 text-white/75">
                {subtitle}
              </AppText>
            ) : null}
          </View>

          <View
            accessibilityRole="text"
            accessibilityLabel={`Peran: ${ROLE_LABEL[role]}`}
            className="self-start rounded-full bg-[#E7C65F] px-3.5 py-1.5"
            style={{ elevation: 3 }}
          >
            <AppText variant="small" className="font-headline-bold text-[11px] uppercase tracking-wider text-[#012A12]">
              {ROLE_LABEL[role]}
            </AppText>
          </View>
        </View>

        {children ? <View className="mt-4">{children}</View> : null}
      </View>
    </LinearGradient>
  );
}
