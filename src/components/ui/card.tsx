import { clsx } from 'clsx';
import { View, type ViewProps } from 'react-native';

export interface CardProps extends ViewProps {
  tone?: 'surface' | 'white';
}

export function Card({ tone = 'white', className, ...rest }: CardProps) {
  return (
    <View
      className={clsx(
        'rounded-lg shadow-ambient',
        tone === 'white' ? 'bg-surface-container-lowest' : 'bg-surface-container-low',
        className,
      )}
      {...rest}
    />
  );
}
