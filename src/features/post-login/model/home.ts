import type { AuthRole } from '@/services/auth-service';

/** Aksi utama Beranda — satu-satunya sumber kebenaran CTA per role. */
export interface HomePrimaryAction {
  label: string;
  description: string;
  href: '/dosen' | '/submission';
}

/** Mitra memulai dari discovery; Dosen memulai dari antrian review. */
export function homePrimaryAction(role: AuthRole): HomePrimaryAction {
  if (role === 'dosen') {
    return {
      label: 'Tinjau Pengajuan',
      description: 'Beri keputusan pada pengabdian yang menunggu Anda.',
      href: '/submission',
    };
  }
  return {
    label: 'Temukan Dosen',
    description: 'Cari kolaborator berdasarkan nama, fakultas, atau kepakaran.',
    href: '/dosen',
  };
}

export interface HomeGreeting {
  title: string;
  subtitle: string;
}

/** Salam kontekstual per role; nama berasal dari sesi dan boleh tidak ada. */
export function homeGreeting(name: string | null, role: AuthRole): HomeGreeting {
  return {
    title: name ? `Selamat datang, ${name}` : 'Selamat datang',
    subtitle:
      role === 'dosen'
        ? 'Tinjau pengajuan dan kelola project bimbingan Anda.'
        : 'Pantau kolaborasi dan lanjutkan pekerjaan hari ini.',
  };
}

export interface HomeStat {
  label: string;
  value: number;
}

export interface HomeSummaryCounts {
  ongoingSubmissions: number;
  activeProjects: number;
  pendingReviews: number;
}

/** Dua angka ringkasan yang relevan untuk role — metrik sekunder, bukan vanity. */
export function homeSummaryStats(role: AuthRole, counts: HomeSummaryCounts): HomeStat[] {
  if (role === 'dosen') {
    return [
      { label: 'Menunggu tinjauan', value: counts.pendingReviews },
      { label: 'Project bimbingan', value: counts.activeProjects },
    ];
  }
  return [
    { label: 'Pengajuan berjalan', value: counts.ongoingSubmissions },
    { label: 'Project aktif', value: counts.activeProjects },
  ];
}

/**
 * Link daftar pengajuan di bawah kartu prioritas — selalu ke `/submission`,
 * terpisah dari CTA utama per role (yang untuk Mitra ke `/dosen`).
 */
export function homeListLink(role: AuthRole): { label: string; href: '/submission' } {
  return role === 'dosen'
    ? { label: 'Buka antrian lengkap', href: '/submission' }
    : { label: 'Lihat semua pengajuan', href: '/submission' };
}
