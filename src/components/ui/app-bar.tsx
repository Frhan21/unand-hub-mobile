import { Pressable, Text, View, type ViewProps } from "react-native";

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export interface AppBarProps extends ViewProps {
  title?: string;
  stepLabel?: string;
  onBack?: () => void;
}

export function AppBar({
  title,
  stepLabel,
  onBack,
  className,
  ...rest
}: AppBarProps) {
  return (
    <View
      className={cn(
        "flex-row items-center justify-between px-5 pb-3 pt-2 mx-auto",
        className,
      )}
      {...rest}
    >
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Kembali"
          hitSlop={8}
          onPress={onBack}
          className="-ml-1 h-12 w-12 items-center justify-center rounded-full active:bg-surface-container-low"
        >
          <Icon name="arrow-left" size={24} />
        </Pressable>
      ) : (
        <View className="h-10 w-10" />
      )}
      <Text
        numberOfLines={1}
        className="flex-1 text-center font-headline-bold text-base tracking-tight text-on-surface"
      >
        {title ?? ""}
      </Text>
      {stepLabel ? (
        <View className="flex-row items-center gap-1.5 rounded-full bg-primary-fixed/30 px-4 py-1">
          <View className="h-1.5 w-1.5 rounded-full bg-primary" />
          <Text className="text-xs font-semibold text-primary">
            {stepLabel}
          </Text>
        </View>
      ) : (
        <View className="h-6 w-6" />
      )}
    </View>
  );
}
