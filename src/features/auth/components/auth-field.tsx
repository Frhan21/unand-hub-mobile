import { forwardRef, useImperativeHandle, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Icon } from '@/components/ui/icon';
import { cn } from '@/lib/utils';

export interface AuthFieldProps extends Omit<TextInputProps, 'className' | 'style'> {
  /** Label yang selalu terlihat (bukan placeholder-only). */
  label: string;
  /** Nama ikon material-design di chip kiri. */
  icon?: ComponentProps<typeof Icon>['name'];
  /** Teks prefix tetap, mis. "+62" (menggantikan ikon). */
  prefix?: string;
  /** Kontrol di ujung kanan field, mis. toggle lihat sandi. */
  rightSlot?: ReactNode;
  /** Pesan error — mengganti warna border dan tampil di bawah field. */
  error?: string | null;
  /** Catatan kecil netral di bawah field. */
  hint?: string;
  containerClassName?: string;
  /** Kelas tambahan untuk TextInput (mis. tinggi minimum multiline). */
  inputClassName?: string;
}

/**
 * Field input terpadu bahasa "Warisan Andalas": tinggi 56px, ikon dalam chip
 * hijau muda, fokus = border primary + ring lembut, error = border error.
 *
 * Kotak field (Pressable) adalah satu-satunya target sentuh dan secara
 * eksplisit memfokuskan input miliknya — tap pada field yang terlihat selalu
 * fokus ke field itu, apa pun hasil hit-test node TextInput di perangkat.
 */
export const AuthField = forwardRef<TextInput, AuthFieldProps>(function AuthField(
  { label, icon, prefix, rightSlot, error, hint, containerClassName, inputClassName, ...inputProps },
  ref,
) {
  const inputRef = useRef<TextInput>(null);
  const [focused, setFocused] = useState(false);
  const invalid = Boolean(error);
  const editable = inputProps.editable !== false;
  const multiline = Boolean(inputProps.multiline);

  useImperativeHandle(ref, () => inputRef.current as TextInput);

  return (
    <View className={cn('gap-1.5', containerClassName)}>
      <AppText variant="body-bold" className="text-[13px]">
        {label}
      </AppText>

      <Pressable
        disabled={!editable}
        onPress={() => inputRef.current?.focus()}
        className={cn(
          multiline
            ? 'flex-row items-start rounded-lg border bg-white px-2.5 py-2.5'
            : 'h-14 flex-row items-center rounded-lg border bg-white pl-2.5 pr-1',
          invalid ? 'border-error bg-error-container/20' : focused ? 'border-primary' : 'border-outline-variant/60',
        )}
        style={focused && !invalid ? styles.focusRing : undefined}
      >
        {icon ? (
          <View style={styles.chip}>
            <Icon name={icon} size={19} color="#018737" />
          </View>
        ) : null}
        {prefix ? (
          <View style={[styles.chip, styles.prefixChip]}>
            <AppText variant="body-bold" className="text-[15px] text-primary">
              {prefix}
            </AppText>
          </View>
        ) : null}

        <View pointerEvents="none" className={multiline ? 'flex-1' : 'h-full flex-1'}>
          <TextInput
            ref={inputRef}
            className={cn(
              'w-full px-3 font-body text-base text-on-surface',
              multiline ? 'py-1' : 'h-full',
              inputClassName,
            )}
            placeholderTextColor="#718076"
            {...inputProps}
            onFocus={(event) => {
              setFocused(true);
              inputProps.onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              inputProps.onBlur?.(event);
            }}
          />
        </View>

        {rightSlot}
      </Pressable>

      {error ? (
        <AppText variant="small" className="text-[12px] text-error" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      ) : hint ? (
        <AppText variant="small" className="text-[12px]">
          {hint}
        </AppText>
      ) : null}
    </View>
  );
});

/** Toggle standar "lihat sandi" untuk dipakai sebagai rightSlot. */
export function PasswordToggle({ visible, onToggle }: { visible: boolean; onToggle: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={visible ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
      className="h-11 w-11 items-center justify-center rounded-full active:bg-surface-container"
      onPress={onToggle}
    >
      <Icon name={visible ? 'eye-outline' : 'eye-off-outline'} size={21} color="#506055" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  focusRing: {
    shadowColor: '#018737',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 8,
    elevation: 2,
  },
  chip: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(221, 245, 227, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prefixChip: {
    width: 'auto',
    paddingHorizontal: 12,
  },
});
