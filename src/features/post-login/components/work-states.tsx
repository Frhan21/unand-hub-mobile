import { ActivityIndicator, View, type ViewProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

/**
 * Permukaan state asinkron untuk layar kerja: loading, empty, dan error.
 * Satu bahasa visual — ikon dalam chip Heritage, judul, deskripsi — supaya
 * kondisi data tidak pernah terlihat seperti layar rusak.
 */

function StateShell({ children, className, ...rest }: ViewProps & { className?: string }) {
  return (
    <View className={cn('flex-1 items-center justify-center px-8 py-10', className)} {...rest}>
      {children}
    </View>
  );
}

function IconChip({ name }: { name: React.ComponentProps<typeof Icon>['name'] }) {
  return (
    <View className="mb-4 h-16 w-16 items-center justify-center rounded-full bg-primary-fixed">
      <Icon name={name} size={28} color="#018737" />
    </View>
  );
}

/** Indikator memuat dengan label opsional; area tetap penuh agar layout stabil. */
export function WorkLoading({ label = 'Memuat…' }: { label?: string }) {
  return (
    <StateShell accessibilityRole="progressbar" accessibilityLabel={label}>
      <ActivityIndicator size="large" color="#018737" />
      <AppText className="mt-4 font-body-medium text-[14px] text-on-surface-variant">{label}</AppText>
    </StateShell>
  );
}

export interface WorkEmptyProps {
  title: string;
  description?: string;
  icon?: React.ComponentProps<typeof Icon>['name'];
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/** Kondisi tanpa data; aksi opsional membawa pengguna ke langkah berikutnya. */
export function WorkEmpty({ title, description, icon = 'inbox-outline', actionLabel, onAction, className }: WorkEmptyProps) {
  return (
    <StateShell className={className}>
      <IconChip name={icon} />
      <AppText variant="headline" className="text-center text-lg text-on-surface">
        {title}
      </AppText>
      {description ? (
        <AppText className="mt-2 max-w-[280px] text-center font-body text-[14px] leading-5 text-on-surface-variant">
          {description}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <Button variant="primary" className="mt-6" onPress={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </StateShell>
  );
}

export interface WorkErrorProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

/** Kegagalan memuat; tombol coba lagi hanya tampil bila retry tersedia. */
export function WorkError({ message = 'Terjadi kendala saat memuat data.', onRetry, className }: WorkErrorProps) {
  return (
    <StateShell className={className}>
      <IconChip name="alert-circle-outline" />
      <AppText variant="headline" className="text-center text-lg text-on-surface">
        Gagal Memuat
      </AppText>
      <AppText
        accessibilityLiveRegion="polite"
        className="mt-2 max-w-[280px] text-center font-body text-[14px] leading-5 text-on-surface-variant"
      >
        {message}
      </AppText>
      {onRetry ? (
        <Button variant="primary" className="mt-6" onPress={onRetry}>
          Coba Lagi
        </Button>
      ) : null}
    </StateShell>
  );
}
