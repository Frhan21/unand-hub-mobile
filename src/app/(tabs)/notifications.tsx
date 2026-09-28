import { ScrollView, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Chip } from '@/components/ui/blocks';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { notifications } from '@/mocks/data';

export default function NotificationsScreen() {
  return (
    <SafeAreaContainer edges={['top']}>
      <ScreenScroll contentClassName="px-5 pb-32 pt-4">
        <View className="flex-row items-end justify-between"><View><AppText variant="headline-bold" className="text-3xl">Notifikasi</AppText><AppText variant="small" className="mt-1">4 pembaruan terbaru</AppText></View><AppText variant="label" className="text-primary">Tandai dibaca</AppText></View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-5 mt-5" contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}><Chip selected>Semua</Chip><Chip>Chat</Chip><Chip>Submission</Chip><Chip>Project</Chip></ScrollView>
        <View className="mt-6 gap-3">
          {notifications.map((item, index) => (
            <View key={item.id} className="flex-row gap-4 rounded-xl bg-surface-container-lowest p-4 shadow-ambient">
              <View className="h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: `${item.tone}18` }}><Icon name={item.icon} size={23} color={item.tone} /></View>
              <View className="flex-1"><View className="flex-row items-center gap-2"><AppText variant="body-bold" className="flex-1">{item.title}</AppText>{index < 2 ? <View className="h-2 w-2 rounded-full bg-primary" /> : null}</View><AppText variant="small" className="mt-1 leading-5">{item.body}</AppText><AppText variant="small" className="mt-2 text-primary">{item.time}</AppText></View>
            </View>
          ))}
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}
