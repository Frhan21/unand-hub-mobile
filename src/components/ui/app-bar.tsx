import { Pressable, Text, View, type ViewProps } from "react-native";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export interface AppBarProps extends ViewProps {
  title?: string;
  stepLabel?: string;
  onBack?: () => void;
}

export function AppBar({ title, stepLabel, onBack, className, ...rest }: AppBarProps) {
  return (
    <View className={cn("border-b border-outline-variant/70 bg-surface-container-lowest px-4", className)} {...rest}>
      <View className="h-16 w-full flex-row items-center">
        <View className="w-12 items-start">
          {onBack ? (
            <Pressable accessibilityRole="button" accessibilityLabel="Kembali" hitSlop={8} onPress={onBack} className="h-11 w-11 items-center justify-center rounded-xl active:bg-surface-container-low">
              <Icon name="arrow-left" size={23} color="#506055" />
            </Pressable>
          ) : null}
        </View>
        <Text numberOfLines={1} className="flex-1 text-center font-headline-bold text-base tracking-tight text-on-surface">{title ?? ""}</Text>
        <View className="w-1/6 items-end">
          {stepLabel ? (
            <View className="rounded-full bg-primary-fixed px-2.5 py-1">
              <Text className="font-body-bold text-[10px] text-primary">{stepLabel}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}
