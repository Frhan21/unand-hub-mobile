import {
  homeGreeting,
  homeListLink,
  homePrimaryAction,
  homeSummaryStats,
  type HomeSummaryCounts,
} from '@/features/post-login/model/home';

describe('homePrimaryAction', () => {
  test('CTA utama Mitra adalah Temukan Dosen menuju direktori dosen', () => {
    const action = homePrimaryAction('mitra');

    expect(action.label).toBe('Temukan Dosen');
    expect(action.href).toBe('/dosen');
    expect(action.description).toContain('kolaborator');
  });

  test('CTA utama Dosen adalah Tinjau Pengajuan menuju antrian submission', () => {
    const action = homePrimaryAction('dosen');

    expect(action.label).toBe('Tinjau Pengajuan');
    expect(action.href).toBe('/submission');
    expect(action.description).toContain('keputusan');
  });
});

describe('homeListLink', () => {
  test('link daftar pengajuan selalu menuju /submission untuk kedua role', () => {
    expect(homeListLink('mitra')).toEqual({ label: 'Lihat semua pengajuan', href: '/submission' });
    expect(homeListLink('dosen')).toEqual({ label: 'Buka antrian lengkap', href: '/submission' });
  });
});

describe('homeGreeting', () => {
  test('memakai nama pengguna saat tersedia', () => {
    const greeting = homeGreeting('Budi Santoso', 'mitra');

    expect(greeting.title).toBe('Selamat datang, Budi Santoso');
    expect(greeting.subtitle).toContain('kolaborasi');
  });

  test('tetap ramah tanpa nama dan subtitle spesifik Dosen', () => {
    const fallback = homeGreeting(null, 'mitra');
    const dosen = homeGreeting('Dr. Rina Fitriana', 'dosen');

    expect(fallback.title).toBe('Selamat datang');
    expect(dosen.subtitle).toContain('pengajuan');
  });
});

describe('homeSummaryStats', () => {
  const counts: HomeSummaryCounts = {
    ongoingSubmissions: 3,
    activeProjects: 2,
    pendingReviews: 5,
  };

  test('Mitra melihat pengajuan berjalan dan project aktif', () => {
    expect(homeSummaryStats('mitra', counts)).toEqual([
      { label: 'Pengajuan berjalan', value: 3 },
      { label: 'Project aktif', value: 2 },
    ]);
  });

  test('Dosen melihat antrian tinjauan dan project bimbingan', () => {
    expect(homeSummaryStats('dosen', counts)).toEqual([
      { label: 'Menunggu tinjauan', value: 5 },
      { label: 'Project bimbingan', value: 2 },
    ]);
  });
});
