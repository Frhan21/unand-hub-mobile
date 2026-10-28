import { Link, type Href } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { StatusBadge, type StatusTone } from '@/components/ui/blocks';

export interface PriorityCardProps {
  /** Nama ikon material-design pada chip kiri. */
  icon: React.ComponentProps<typeof Icon>['name'];
  /** Konteks kecil di atas judul, mis. "Pengajuan baru". */
  label: string;
  title: string;
  meta?: string;
  href: Href;
  status?: StatusTone;
  statusLabel?: string;
}

/**
 * Kartu tugas prioritas untuk dashboard dan daftar kerja: ikon chip Heritage,
 * konteks, judul, meta, dan status opsional. Seluruh kartu navigable —
 * tidak ada kartu yang tampak bisa dibuka tetapi tidak beraksi.
 */
export function PriorityCard({ icon, label, title, meta, href, status, statusLabel }: PriorityCardProps) {
  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${title}`}
        className="flex-row items-center gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient active:opacity-75"
      >
        <View className="h-12 w-12 items-center justify-center rounded-xl bg-primary-fixed/25">
          <Icon name={icon} size={24} color="#018737" />
        </View>

        <View className="flex-1">
          <AppText variant="small" className="text-primary">
            {label}
          </AppText>
          <AppText variant="body-bold" className="mt-1" numberOfLines={1}>
            {title}
          </AppText>
          {meta ? (
            <AppText variant="small" className="mt-1" numberOfLines={1}>
              {meta}
            </AppText>
          ) : null}
        </View>

        {status && statusLabel ? <StatusBadge status={status} label={statusLabel} /> : null}
      </Pressable>
    </Link>
  );
}
