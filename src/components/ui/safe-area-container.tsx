import { SafeAreaView, type SafeAreaViewProps } from 'react-native-safe-area-context';

import { cn } from '@/lib/utils';

export function SafeAreaContainer({ className, ...rest }: SafeAreaViewProps) {
  return <SafeAreaView className={cn('flex-1 bg-background', className)} {...rest} />;
}
