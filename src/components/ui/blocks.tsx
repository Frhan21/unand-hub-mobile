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
        <Image source={uri} contentFit="cover" style={{ width: size, height: size }} />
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
    <View className="h-12 flex-row items-center gap-3 rounded-xl bg-surface-container-low px-4">
      <Icon name="magnify" size={21} />
      <TextInput
        accessibilityLabel={placeholder}
        className="flex-1 font-body text-sm text-on-surface"
        placeholder={placeholder}
        placeholderTextColor="#6e7a6d"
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
  submitted: 'bg-blue-100 text-blue-700',
  accepted: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
  cancelled: 'bg-red-100 text-red-700',
  active: 'bg-green-100 text-green-700',
  completion_requested: 'bg-amber-100 text-amber-700',
  completed: 'bg-surface-container-high text-on-surface-variant',
  pending: 'bg-amber-100 text-amber-700',
} as const;

export function StatusBadge({ status, label }: { status: keyof typeof statusTone; label: string }) {
  return (
    <View className={cn('self-start rounded-full px-3 py-1', statusTone[status].split(' ')[0])}>
      <AppText variant="small" className={cn('font-body-bold', statusTone[status].split(' ')[1])}>
        {label}
      </AppText>
    </View>
  );
}
