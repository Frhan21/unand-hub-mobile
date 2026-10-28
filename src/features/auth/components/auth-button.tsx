import { type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { HeritageColors } from '../heritage-colors';

export interface AuthButtonProps {
  children: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  /** Menampilkan indikator proses (dipakai saat fase API). */
  loading?: boolean;
  className?: string;
}

/**
 * CTA pill khas auth: flat emerald, tinggi 56px, bayangan hijau lembut.
 * Sengaja bukan override `Button` global (cn tanpa tailwind-merge).
 */
export function AuthButton({ children, onPress, disabled, loading, className }: AuthButtonProps) {
  const inactive = Boolean(disabled) || Boolean(loading);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: Boolean(loading) }}
      className={
        'h-14 flex-row items-center justify-center gap-2 rounded-full bg-primary active:opacity-90' +
        (inactive ? ' opacity-40' : '') +
        (className ? ` ${className}` : '')
      }
      style={styles.ctaShadow}
      disabled={inactive}
      onPress={onPress}
    >
      {loading ? <ActivityIndicator size="small" color="#FFFFFF" /> : null}
      {typeof children === 'string' ? (
        <Text numberOfLines={1} className="font-headline-bold text-base text-white">
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ctaShadow: {
    shadowColor: HeritageColors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 4,
  },
});
