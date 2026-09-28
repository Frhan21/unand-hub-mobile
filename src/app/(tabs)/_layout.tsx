import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { FloatingTabButton } from "@/components/ui/floating-tab-button";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomOffset = Math.max(insets.bottom, 12);

  return (
    <Tabs className="flex-1 bg-background">
      <TabSlot />

      <TabList asChild>
        <View
          pointerEvents="box-none"
          className="absolute bottom-0 flex-row items-center rounded-full border border-outline-variant/30 bg-surface-container-lowest/95 px-2 py-1.5 shadow-ambient"
          style={{
            alignSelf: "center",
            bottom: bottomOffset,
            elevation: 8,
            maxWidth: 448,
            width: "92%",
            zIndex: 10,
          }}
        >
          <TabTrigger name="index" href="/(tabs)" asChild>
            <FloatingTabButton
              icon="home-variant-outline"
              activeIcon="home-variant"
              label="Home"
            />
          </TabTrigger>

          <TabTrigger name="dosen" href="/(tabs)/dosen" asChild>
            <FloatingTabButton
              icon="school-outline"
              activeIcon="school"
              label="Dosen"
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
  );
}
