import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { AppBar } from '@/components/ui/app-bar';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { SafeAreaContainer } from '@/components/ui/safe-area-container';
import { ScreenScroll } from '@/components/ui/screen';
import { AuthField } from '@/features/auth/components/auth-field';
import { useAuthSession } from '@/features/auth/session/auth-session';
import { MockTag } from '@/features/post-login/components/mock-tag';
import { WorkEmpty } from '@/features/post-login/components/work-states';
import { WorkHeader } from '@/features/post-login/components/work-header';
import { submissionActionsFor } from '@/features/post-login/model/submission-actions';
import { lecturers, submissions } from '@/mocks/data';

type Outcome = 'none' | 'accepted' | 'rejected' | 'cancelled';

const OUTCOME_TONE: Record<Exclude<Outcome, 'none'>, { label: string }> = {
  accepted: { label: 'Diterima' },
  rejected: { label: 'Ditolak' },
  cancelled: { label: 'Dibatalkan' },
};

/** Detail submission role-aware. Data & keputusan masih fixture berlabel —
 * baseline submission blocked (SUBMISSION-01); backend tetap otoritas. */
export default function SubmissionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { role } = useAuthSession();
  const submission = submissions.find((item) => item.id === id);
  const lecturer = submission ? lecturers.find((item) => item.id === submission.lecturerId) : undefined;
  const inUserScope = Boolean(submission && (submission.audience === 'both' || submission.audience === role));

  const [outcome, setOutcome] = useState<Outcome>('none');
  const [showReject, setShowReject] = useState(false);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState<Outcome | null>(null);

  if (!submission || !inUserScope) {
    return (
      <SafeAreaContainer>
        <AppBar title="Detail Submission" onBack={() => router.back()} />
        <ScreenScroll contentClassName="px-5">
          <WorkEmpty
            title="Pengajuan tidak ditemukan"
            description="Pengajuan mungkin sudah tidak tersedia."
            icon="file-document-outline"
            actionLabel="Kembali"
            onAction={() => router.back()}
          />
        </ScreenScroll>
      </SafeAreaContainer>
    );
  }

  const actions = submissionActionsFor(role, {
    decisionPending: submission.decisionPending,
    inUserScope,
  });
  const canDecide = outcome === 'none' && busy === null;

  const decide = (next: Exclude<Outcome, 'none'>) => {
    if (!canDecide) return;
    if (next === 'rejected' && !reason.trim()) return;
    setBusy(next);
    // Simulasi keputusan pada fixture — integrasi API menyusul.
    setTimeout(() => {
      setOutcome(next);
      setBusy(null);
      setShowReject(false);
    }, 600);
  };

  const badge = outcome === 'none'
    ? { label: submission.presentationLabel }
    : OUTCOME_TONE[outcome];

  return (
    <SafeAreaContainer>
      <AppBar title="Detail Submission" onBack={() => router.back()} />
      <ScreenScroll contentClassName="pb-10">
        <WorkHeader title={submission.title} subtitle={`Pengajuan fixture dari ${submission.partner}`} role={role} insetTop={false}>
          <View className="flex-row items-center gap-3">
            <View className="rounded-full bg-white px-3 py-1.5">
              <AppText variant="small" className="font-body-bold text-[11px] uppercase tracking-wider text-[#012A12]">
                {badge.label}
              </AppText>
            </View>
            <MockTag label="Contoh data" />
          </View>
        </WorkHeader>

        <View className="px-5">
          <View className="mt-5 overflow-hidden rounded-2xl border border-outline-variant/70 bg-surface-container-lowest">
            <Info label="Dosen tujuan" value={lecturer?.name ?? '—'} />
            <Info label="Kategori" value={submission.category} divider />
            <Info label="Lokasi" value={submission.location} divider />
            <Info label="Estimasi dana" value={submission.budget} divider last />
          </View>

          <AppText variant="headline-bold" className="mb-3 mt-7 text-xl">
            Permasalahan
          </AppText>
          <AppText className="leading-7 text-on-surface-variant">{submission.description}</AppText>

          <AppText variant="headline-bold" className="mb-3 mt-7 text-xl">
            Lampiran
          </AppText>
          <View className="gap-3">
            {submission.attachments.map((file) => (
              <View key={file.name} className="flex-row items-center gap-3 rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-4 shadow-ambient">
                <View className="h-12 w-12 items-center justify-center rounded-xl bg-error-container">
                  <Icon name="file-pdf-box" color="#ba1a1a" size={26} />
                </View>
                <View className="flex-1">
                  <AppText variant="body-bold" numberOfLines={1}>
                    {file.name}
                  </AppText>
                  <AppText variant="small" className="mt-1">
                    {file.size} · PDF
                  </AppText>
                </View>
              </View>
            ))}
          </View>

          {outcome !== 'none' ? (
            <View className="mt-7 flex-row gap-3 rounded-xl bg-secondary-container p-4">
              <Icon name="check-circle-outline" color="#174D24" />
              <AppText variant="small" className="flex-1 leading-5 text-on-secondary-container">
                Keputusan contoh tercatat di layar ini ({OUTCOME_TONE[outcome].label.toLowerCase()}) — belum tersinkron ke server.
              </AppText>
            </View>
          ) : null}

          {actions.length > 0 && outcome === 'none' ? (
            <>
              <AppText variant="headline-bold" className="mb-3 mt-7 text-xl">
                Keputusan
              </AppText>
              {role === 'dosen' ? (
                <>
                  {showReject ? (
                    <View className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest p-4">
                      <AuthField
                        label="Alasan penolakan"
                        icon="text-long"
                        value={reason}
                        onChangeText={setReason}
                        multiline
                        placeholder="Jelaskan alasan pengajuan belum dapat dilanjutkan…"
                      />
                      <View className="mt-3 flex-row gap-3">
                        <Button variant="outline" className="flex-1" onPress={() => setShowReject(false)}>
                          Batal
                        </Button>
                        <Button variant="danger" className="flex-1" disabled={!reason.trim() || busy !== null} onPress={() => decide('rejected')}>
                          {busy === 'rejected' ? <ActivityIndicator size="small" color="#ffffff" /> : 'Tolak Pengajuan'}
                        </Button>
                      </View>
                    </View>
                  ) : (
                    <View className="flex-row gap-3">
                      <Button
                        className="flex-1"
                        disabled={!canDecide || busy !== null}
                        onPress={() => decide('accepted')}
                      >
                        {busy === 'accepted' ? <ActivityIndicator size="small" color="#ffffff" /> : 'Terima'}
                      </Button>
                      <Button variant="danger" className="flex-1" disabled={!canDecide || busy !== null} onPress={() => setShowReject(true)}>
                        Tolak…
                      </Button>
                    </View>
                  )}
                </>
              ) : (
                <>
                  <View className="mb-5 flex-row gap-3 rounded-xl bg-tertiary/20 p-4">
                    <Icon name="clock-outline" color="#746300" />
                    <AppText variant="small" className="flex-1 leading-5">
                      Pengajuan menunggu keputusan dosen. Anda dapat membatalkannya selama status masih dikirim.
                    </AppText>
                  </View>
                  <Button variant="danger" disabled={!canDecide || busy !== null} onPress={() => decide('cancelled')}>
                    {busy === 'cancelled' ? <ActivityIndicator size="small" color="#ffffff" /> : 'Batalkan Pengajuan'}
                  </Button>
                </>
              )}
            </>
          ) : null}

          {actions.length === 0 ? (
            <View className="mt-7 flex-row items-center gap-3 rounded-xl border border-outline-variant/50 bg-surface-container-low p-4">
              <Icon name="eye-outline" size={20} color="#506055" />
              <AppText variant="small" className="flex-1 leading-5">
                Tidak ada aksi yang tersedia untuk Anda pada status ini.
              </AppText>
            </View>
          ) : null}
        </View>
      </ScreenScroll>
    </SafeAreaContainer>
  );
}

function Info({ label, value, divider, last }: { label: string; value: string; divider?: boolean; last?: boolean }) {
  return (
    <View className={`px-4 py-4 ${divider && !last ? 'border-t border-outline-variant/20' : ''}`}>
      <AppText variant="small">{label}</AppText>
      <AppText variant="body-bold" className="mt-1">
        {value}
      </AppText>
    </View>
  );
}
