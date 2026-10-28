import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { HeritageColors } from '@/features/auth/heritage-colors';
import { cn } from '@/lib/utils';

export interface MockTagProps {
  label?: string;
  className?: string;
}

/**
 * Penanda jujur untuk data fixture: konten di bawahnya adalah contoh,
 * belum tersinkron dengan API. Dipakai pada review queue Dosen dan
 * permukaan mock lain sampai kontraknya terverifikasi.
 */
export function MockTag({ label = 'Contoh data · belum tersinkron', className }: MockTagProps) {
  return (
    <View
      accessibilityRole="text"
      accessibilityLabel={label}
      className={cn('self-start rounded-full border bg-[#E7C65F]/15 px-3 py-1.5', className)}
      style={{ borderColor: `${HeritageColors.goldDeep}66` }}
    >
      <AppText variant="small" className="font-body-bold text-[11px] text-[#8A6B1A]">
        {label}
      </AppText>
    </View>
  );
}
