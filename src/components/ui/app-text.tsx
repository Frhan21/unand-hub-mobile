import { Text, type TextProps } from 'react-native';

export type AppTextProps = TextProps & {
  variant?: 'headline' | 'headline-bold' | 'title' | 'subtitle' | 'body' | 'body-medium' | 'body-bold' | 'label' | 'small';
};

export function AppText({ variant = 'body', style, ...rest }: AppTextProps) {
  return (
    <Text
      className={classNames({
        'font-headline text-on-surface': variant === 'headline',
        'font-headline-bold text-on-surface': variant === 'headline-bold',
        'font-headline-bold text-3xl text-on-surface': variant === 'title',
        'font-headline text-xl text-on-surface': variant === 'subtitle',
        'font-body text-base text-on-surface': variant === 'body',
        'font-body-medium text-base text-on-surface': variant === 'body-medium',
        'font-body-bold text-base text-on-surface': variant === 'body-bold',
        'font-body-medium text-sm text-on-surface-variant': variant === 'label',
        'font-body text-xs text-on-surface-variant': variant === 'small',
      })}
      style={style}
      {...rest}
    />
  );
}

function classNames(obj: Record<string, boolean | undefined>) {
  return Object.entries(obj)
    .filter(([, v]) => v)
    .map(([k]) => k)
    .join(' ');
}
