import { useRef, useState } from 'react';
import { TextInput, View } from 'react-native';

import { cn } from '@/lib/utils';

export interface OtpInputProps {
  length?: number;
  onComplete?: (code: string) => void;
  className?: string;
}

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
      clean.slice(0, length).split('').forEach((digit, offset) => {
        next[Math.min(index + offset, length - 1)] = digit;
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
        <View
          key={i}
          className={cn(
            'h-14 flex-1 items-center justify-center rounded-xl border bg-surface-container-lowest',
            digits[i] ? 'border-primary' : 'border-outline-variant/50',
          )}
        >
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
      ))}
    </View>
  );
}
