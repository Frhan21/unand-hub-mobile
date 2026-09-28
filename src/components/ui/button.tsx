import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { Pressable, Text, type PressableProps } from 'react-native';

type Variant = 'primary' | 'secondary' | 'outline' | 'danger';
type Size = 'md' | 'lg';

export interface ButtonProps extends PressableProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children?: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className, children, disabled, ...rest }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: Boolean(disabled) }}
      className={clsx(
        'min-h-12 items-center justify-center rounded-xl active:opacity-80',
        variant === 'primary' && 'bg-primary px-6',
        variant === 'secondary' && 'bg-primary-fixed/25 px-6',
        variant === 'outline' && 'border border-outline-variant bg-transparent px-6',
        variant === 'danger' && 'bg-error px-6',
        size === 'md' ? 'py-3' : 'min-h-14 py-4',
        disabled && 'opacity-40',
        className,
      )}
      disabled={disabled}
      {...rest}
    >
      {typeof children === 'string' ? (
        <Text
          numberOfLines={1}
          className={clsx(
            'font-headline-bold text-base',
            variant === 'primary' || variant === 'danger' ? 'text-on-primary' : 'text-primary',
          )}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}
