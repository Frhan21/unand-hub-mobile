import { Image } from 'expo-image';
import type { ReactNode } from 'react';
import { Pressable, TextInput, View, type PressableProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

export function Avatar({ uri, size = 48, label }: { uri?: string; size?: number; label: string }) {
  return (
    <View
      className="items-center justify-center overflow-hidden rounded-full bg-primary-fixed"
      style={{ width: size, height: size }}
    >
      {uri ? (
        <Image
          source={uri}
          contentFit="cover"
          transition={150}
          onError={() => undefined}
          style={{ width: size, height: size }}
        />
      ) : (
        <AppText variant="body-bold" className="text-primary">
          {label.slice(0, 2).toUpperCase()}
        </AppText>
      )}
    </View>
  );
}

export function Chip({ selected, children, className, ...props }: PressableProps & { selected?: boolean; children: ReactNode }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className={cn(
        'min-h-10 items-center justify-center rounded-full px-4 active:opacity-75',
        selected ? 'bg-primary' : 'bg-surface-container-low',
        className,
      )}
      {...props}
    >
      <AppText variant="label" className={selected ? 'text-on-primary' : undefined}>
        {children}
      </AppText>
    </Pressable>
  );
}

export function SearchField({ placeholder = 'Cari...', value, onChangeText }: { placeholder?: string; value?: string; onChangeText?: (value: string) => void }) {
  return (
    <View className="h-14 flex-row items-center gap-3 rounded-md border border-outline-variant/50 bg-surface-container-lowest px-4">
      <Icon name="magnify" size={21} />
      <TextInput
        accessibilityLabel={placeholder}
        className="flex-1 font-body text-sm text-on-surface"
        placeholder={placeholder}
        placeholderTextColor="#718076"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}

export function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <View className="mb-4 flex-row items-center justify-between">
      <AppText variant="headline-bold" className="text-xl">
        {title}
      </AppText>
      {action ? <AppText variant="label" className="text-primary">{action}</AppText> : null}
    </View>
  );
}

const statusTone = {
  submitted: 'bg-surface-container-high text-primary',
  accepted: 'bg-secondary-container text-on-secondary-container',
  rejected: 'bg-error-container text-error-on-container',
  cancelled: 'bg-error-container text-error-on-container',
  active: 'bg-secondary-container text-on-secondary-container',
  completion_requested: 'bg-tertiary/25 text-on-surface',
  completed: 'bg-surface-container-high text-on-surface-variant',
  pending: 'bg-tertiary/25 text-on-surface',
} as const;

export type StatusTone = keyof typeof statusTone;

export function StatusBadge({ status, label }: { status: StatusTone; label: string }) {
  return (
    <View className={cn('self-start rounded-full px-3 py-1', statusTone[status].split(' ')[0])}>
      <AppText variant="small" className={cn('font-medium tracking-wider text-xs uppercase', statusTone[status].split(' ')[1])}>
        {label}
      </AppText>
    </View>
  );
}
