import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { ScrollView, View, type ScrollViewProps, type ViewProps } from 'react-native';

interface BaseProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function Screen({ children, className }: BaseProps) {
  return <View className={clsx('flex-1 bg-background', className)}>{children}</View>;
}

export function ScreenScroll({
  children,
  className,
  contentClassName,
  ...rest
}: BaseProps & Omit<ScrollViewProps, 'className' | 'contentContainerStyle'>) {
  return (
    <ScrollView
      className={clsx('flex-1', className)}
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      {...rest}
    >
      <View className={clsx('flex-1', contentClassName)}>{children}</View>
    </ScrollView>
  );
}

export function Container({ children, className, ...rest }: BaseProps & ViewProps) {
  return (
    <View className={clsx('flex-1 px-4', className)} {...rest}>
      {children}
    </View>
  );
}
