import type { ComponentProps, ReactNode } from "react";
import { Pressable, View, type PressableProps } from "react-native";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { AppText } from "@/components/ui/app-text";
import { Icon } from "@/components/ui/icon";

type IconName = ComponentProps<typeof Icon>["name"];

type FloatingTabButtonProps = PressableProps & {
  icon: IconName;
  activeIcon: IconName;
  label: string;
  isFocused?: boolean;
  children?: ReactNode;
};

export function FloatingTabButton({
  icon,
  activeIcon,
  label,
  isFocused = false,
  ...props
}: FloatingTabButtonProps) {
  const reduceMotion = useReducedMotion();
  const animatedStyle = useAnimatedStyle(() => {
    if (reduceMotion) {
      return {
        opacity: isFocused ? 1 : 0,
        transform: [{ scale: isFocused ? 1 : 0.85 }],
      };
    }

    return {
      opacity: withTiming(isFocused ? 1 : 0, { duration: 180 }),
      transform: [
        {
          scale: withSpring(isFocused ? 1 : 0.85, {
            damping: 18,
            stiffness: 220,
            mass: 0.7,
          }),
        },
      ],
    };
  });

  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      className="min-h-14 flex-1 items-center justify-center rounded-full active:opacity-70"
      {...props}
    >
      <Animated.View
        pointerEvents="none"
        className="absolute inset-x-1 inset-y-1 rounded-full bg-primary-fixed/40"
        style={animatedStyle}
      />
      <View className="items-center justify-center gap-0.5">
        <Icon
          name={isFocused ? activeIcon : icon}
          size={22}
          color={isFocused ? "#006b2a" : "#6e7a6d"}
        />
        <AppText
          variant="small"
          className={
            isFocused
              ? "font-body-bold text-primary"
              : "text-on-surface-variant"
          }
        >
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}
