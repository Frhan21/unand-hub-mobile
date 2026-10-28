import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FloatingTabButton } from "@/components/ui/floating-tab-button";
import { SessionGate } from "@/features/post-login/components/session-gate";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 8);

  return (
    <SessionGate allow="authenticated">
      <Tabs className="flex-1 bg-background">
      <TabSlot />

      <TabList asChild>
        <View
          pointerEvents="box-none"
          className="absolute inset-x-0 bottom-0 flex-row items-start border-t border-outline-variant/30 bg-surface-container-lowest px-3 pt-2"
          style={{
            elevation: 10,
            paddingBottom: bottomPadding,
            zIndex: 10,
          }}
        >
          <TabTrigger name="index" href="/(tabs)" asChild>
            <FloatingTabButton
              icon="home-variant-outline"
              activeIcon="home-variant"
              label="Beranda"
            />
          </TabTrigger>

          <TabTrigger name="chat" href="/(tabs)/chat" asChild>
            <FloatingTabButton
              icon="message-text-outline"
              activeIcon="message-text"
              label="Chat"
            />
          </TabTrigger>

          <TabTrigger name="notifications" href="/(tabs)/notifications" asChild>
            <FloatingTabButton
              icon="bell-outline"
              activeIcon="bell"
              label="Notifikasi"
            />
          </TabTrigger>

          <TabTrigger name="profile" href="/(tabs)/profile" asChild>
            <FloatingTabButton
              icon="account-outline"
              activeIcon="account"
              label="Profil"
            />
          </TabTrigger>
        </View>
      </TabList>
      </Tabs>
    </SessionGate>
  );
}
