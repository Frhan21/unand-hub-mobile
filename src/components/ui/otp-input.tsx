import { useRef, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';

import { cn } from '@/lib/utils';

export interface OtpInputProps {
  length?: number;
  onComplete?: (code: string) => void;
  className?: string;
}

/**
 * Enam digit kode verifikasi. Logic dipertahankan persis (paste multi-digit,
 * backspace lintas kotak, autocomplete sms-otp); tampilan mengikuti bahasa
 * "Warisan Andalas": kotak 56px, digit terisi diberi tint hijau.
 *
 * Setiap kotak (Pressable) adalah target sentuh yang memfokuskan input-nya
 * sendiri — tap pada kotak yang terlihat selalu fokus ke kotak itu.
 */
export function OtpInput({ length = 6, onComplete, className }: OtpInputProps) {
  const [digits, setDigits] = useState<string[]>(Array(length).fill(''));
  const refs = useRef<(TextInput | null)[]>([]);

  const updateDigits = (next: string[]) => {
    setDigits(next);
    onComplete?.(next.join(''));
  };

  const setDigit = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '');
    if (clean.length > 1) {
      const next = [...digits];
      clean.slice(0, length - index).split('').forEach((digit, offset) => {
        next[index + offset] = digit;
      });
      updateDigits(next);
      refs.current[Math.min(index + clean.length, length - 1)]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = clean;
    updateDigits(next);
    if (clean && index < length - 1) refs.current[index + 1]?.focus();
  };

  return (
    <View className={cn('flex-row items-center justify-between gap-2', className)}>
      {Array.from({ length }).map((_, i) => (
        <Pressable
          key={i}
          onPress={() => refs.current[i]?.focus()}
          className={cn(
            'h-14 flex-1 items-center justify-center rounded-lg border',
            digits[i]
              ? 'border-primary bg-primary-fixed/30'
              : 'border-outline-variant/60 bg-surface-container-lowest',
          )}
        >
          <View pointerEvents="none" className="h-full w-full items-center justify-center">
            <TextInput
              ref={(ref) => {
                refs.current[i] = ref;
              }}
              accessibilityLabel={`Digit kode ${i + 1}`}
              className="h-full w-full text-center font-headline-bold text-xl text-on-surface"
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              autoComplete={i === 0 ? 'sms-otp' : 'off'}
              maxLength={i === 0 ? length : 1}
              value={digits[i]}
              onChangeText={(value) => setDigit(i, value)}
              onKeyPress={(event) => {
                if (event.nativeEvent.key === 'Backspace' && !digits[i] && i > 0) {
                  const next = [...digits];
                  next[i - 1] = '';
                  updateDigits(next);
                  refs.current[i - 1]?.focus();
                }
              }}
            />
          </View>
        </Pressable>
      ))}
    </View>
  );
}
