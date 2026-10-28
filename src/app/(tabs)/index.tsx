import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import type { ComponentProps } from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { SectionHeader } from '@/components/ui/blocks';
import { Icon } from '@/components/ui/icon';
import { ScreenScroll } from '@/components/ui/screen';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { MockTag } from '@/features/post-login/components/mock-tag';
import { PriorityCard } from '@/features/post-login/components/priority-card';
import { WorkHeader } from '@/features/post-login/components/work-header';
import { homeGreeting, homeListLink, homePrimaryAction, homeSummaryStats } from '@/features/post-login/model/home';
import { activities, news } from '@/mocks/data';

type IconName = ComponentProps<typeof Icon>['name'];

/** CTA utama per role di band header — emas menandai prioritas. */
const CTA_ICON: Record<'mitra' | 'dosen', IconName> = {
  mitra: 'account-search-outline',
  dosen: 'clipboard-text-outline',
};

/**
 * Fixture konten kerja per role. Angka dan kartu masih mock jujur; saat
 * domain API terverifikasi, kartu-kartu ini digantikan data live dengan
 * view model yang sama.
 */
const roleContent = {
  mitra: {
    sectionTitle: 'Perlu Perhatian',
    stats: { ongoingSubmissions: 1, activeProjects: 1, pendingReviews: 0 },
    cards: [
      { icon: 'file-document-outline' as IconName, label: 'Submission aktif', title: 'Sistem Irigasi Pintar', meta: 'Menunggu tanggapan dosen', href: '/submission/irigasi' as const },
      { icon: 'briefcase-outline' as IconName, label: 'Project berjalan', title: 'Pendampingan Kelompok Tani', meta: 'Logbook terakhir 13 Oktober', href: '/project/irigasi' as const, status: 'active' as const, statusLabel: 'Aktif' },
    ],
  },
  dosen: {
    sectionTitle: 'Antrian Tinjauan',
    stats: { ongoingSubmissions: 0, activeProjects: 1, pendingReviews: 2 },
    cards: [
      { icon: 'clipboard-text-outline' as IconName, label: 'Pengajuan fixture', title: 'Digitalisasi UMKM Limau Manis', meta: 'Dari Mitra Usaha Bersama', href: '/submission/umkm' as const },
      { icon: 'clipboard-text-outline' as IconName, label: 'Pengajuan fixture', title: 'Sistem Irigasi Pintar', meta: 'Dari Kelompok Tani Lembah Anai', href: '/submission/irigasi' as const },
    ],
  },
};

export default function HomeScreen() {
  const { role, user } = useAuthSession();
  const content = roleContent[role];
  const action = homePrimaryAction(role);
  const listLink = homeListLink(role);
  const greeting = homeGreeting(user?.name ?? null, role);
  const stats = homeSummaryStats(role, content.stats);
  const { width } = useWindowDimensions();
  const slideWidth = Math.min(width - 40, 420);

  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />

      {/* Band Heritage fixed — konteks peran + CTA utama selalu terlihat. */}
      <WorkHeader title={greeting.title} subtitle={greeting.subtitle} role={role}>
        <Link href={action.href} asChild>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={action.label}
            className="flex-row items-center gap-3.5 rounded-2xl bg-[#E7C65F] p-4 active:opacity-90"
          >
            <View className="h-11 w-11 items-center justify-center rounded-xl bg-[#012A12]/10">
              <Icon name={CTA_ICON[role]} size={22} color="#012A12" />
            </View>
            <View className="flex-1">
              <AppText variant="body-bold" className="text-[15px] text-[#012A12]">
                {action.label}
              </AppText>
              <AppText variant="small" className="mt-0.5 text-[#6B5410]" numberOfLines={2}>
                {action.description}
              </AppText>
            </View>
            <Icon name="arrow-right" size={20} color="#012A12" />
          </Pressable>
        </Link>
      </WorkHeader>

      <ScreenScroll contentClassName="px-5 pb-32 pt-6">
        {/* Ringkasan sekunder — dua angka paling relevan untuk role. */}
        <View className="flex-row gap-3">
          {stats.map((stat) => (
            <View key={stat.label} className="flex-1 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4">
              <AppText variant="headline-bold" className="text-2xl text-primary">
                {stat.value}
              </AppText>
              <AppText variant="small" className="mt-1">
                {stat.label}
              </AppText>
            </View>
          ))}
        </View>

        {/* Tugas prioritas — selalu sebelum konten editorial. */}
        <View className="mt-7">
          <View className="mb-4 flex-row items-center justify-between gap-3">
            <AppText variant="headline-bold" className="text-xl">
              {content.sectionTitle}
            </AppText>
            <MockTag />
          </View>
          <View className="gap-3">
            {content.cards.map((card) => (
              <PriorityCard key={card.title} {...card} />
            ))}
          </View>
          <Link href={listLink.href} asChild>
            <Pressable accessibilityRole="button" accessibilityLabel={listLink.label} className="mt-3 min-h-11 self-start justify-center rounded-lg px-1 active:opacity-70">
              <AppText variant="label" className="font-body-bold text-primary">
                {listLink.label}
              </AppText>
            </Pressable>
          </Link>
        </View>

        {/* Editorial sekunder — kegiatan dan berita tetap data mock statis. */}
        <View className="mt-8">
          <SectionHeader title="Kegiatan Pengabdian" />
          <ScrollView
            horizontal
            pagingEnabled
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
            className="-mx-5"
            contentContainerStyle={{ paddingHorizontal: 20 }}
            snapToInterval={slideWidth}
          >
            {activities.map((item) => (
              <View key={item.id} className="pr-3" style={{ width: slideWidth }}>
                <View className="h-48 overflow-hidden rounded-2xl bg-primary">
                  <Image source={item.image} contentFit="cover" style={{ width: '100%', height: '100%' }} />
                  <View className="absolute inset-0 justify-end bg-black/35 p-5">
                    <AppText variant="small" className="font-body-bold uppercase tracking-wider text-white/85">
                      {item.location}
                    </AppText>
                    <AppText variant="headline-bold" className="mt-1 text-xl leading-6 text-white" numberOfLines={2}>
                      {item.title}
                    </AppText>
                    <AppText variant="small" className="mt-2 text-white/85" numberOfLines={1}>
                      {item.caption}
                    </AppText>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
          <View className="mt-3 flex-row justify-center gap-1.5">
            {activities.map((item, index) => (
              <View key={item.id} className={index === 0 ? 'h-2 w-5 rounded-full bg-primary' : 'h-2 w-2 rounded-full bg-outline-variant'} />
            ))}
          </View>
        </View>

        <View className="mt-8">
          <SectionHeader title="Berita Terkini" />
          <View className="gap-3">
            {news.map((item) => (
              <View key={item.id} className="flex-row gap-4 rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-3 shadow-ambient">
                <Image source={item.image} contentFit="cover" style={{ width: 88, height: 88, borderRadius: 12 }} />
                <View className="flex-1 py-1">
                  <AppText variant="small" className="font-body-bold uppercase tracking-wider text-primary">
                    {item.category}
                  </AppText>
                  <AppText variant="body-bold" numberOfLines={2} className="mb-2 mt-1 leading-5">
                    {item.title}
                  </AppText>
                  <AppText variant="small">{item.meta}</AppText>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScreenScroll>
    </View>
  );
}
