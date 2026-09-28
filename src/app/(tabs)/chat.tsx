import { Link } from "expo-router";
import { Pressable, ScrollView, View } from "react-native";

import { AppText } from "@/components/ui/app-text";
import { Avatar, Chip, SearchField } from "@/components/ui/blocks";
import { SafeAreaContainer } from "@/components/ui/safe-area-container";
import { ScreenScroll } from "@/components/ui/screen";
import { conversations } from "@/mocks/data";

export default function ChatScreen() {
  return (
    <SafeAreaContainer edges={["top"]}>
      <ScreenScroll contentClassName="px-5 pb-32 pt-4">
        <AppText variant="headline-bold" className="text-3xl">
          Pesan
        </AppText>
        <View className="mt-5">
          <SearchField placeholder="Cari percakapan" />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="-mx-5 mt-4"
          contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
        >
          <Chip selected>Semua</Chip>
          <Chip>Belum Dibaca</Chip>
          <Chip>Dosen</Chip>
          <Chip>Grup Project</Chip>
        </ScrollView>
        <View className="mt-4 overflow-hidden rounded-xl bg-surface-container-lowest shadow-ambient">
          {conversations.map((item, index) => (
            <Link
              key={item.id}
              href={{ pathname: "/chat/[id]", params: { id: item.id } }}
              asChild
            >
              <Pressable
                className={`flex-row gap-3 px-4 py-4 active:bg-surface-container-low ${index < conversations.length - 1 ? "border-b border-outline-variant/20" : ""}`}
              >
                <Avatar uri={item.image} label={item.name} size={54} />
                <View className="flex-1">
                  <View className="flex-row items-start justify-between gap-2">
                    <AppText
                      variant="body-bold"
                      className="flex-1"
                      numberOfLines={1}
                    >
                      {item.name}
                    </AppText>
                    <AppText variant="small">{item.time}</AppText>
                  </View>
                  <View className="mt-1 flex-row items-center gap-2">
                    <AppText
                      variant="small"
                      className="flex-1 leading-5"
                      numberOfLines={2}
                    >
                      {item.preview}
                    </AppText>
                    {item.unread ? (
                      <View className="h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1">
                        <AppText
                          variant="small"
                          className="font-body-bold text-on-primary"
                        >
                          {item.unread}
                        </AppText>
                      </View>
                    ) : null}
                  </View>
                </View>
              </Pressable>
            </Link>
          ))}
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
