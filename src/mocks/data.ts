import type { ProjectStatus } from '@/features/post-login/model/project-actions';

export const images = {
  budi: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9WHIwCfkgpoGzRDEI-I-KAQSZ62xF91_G9k28T2bL3W1bcuSQupYhxZAykizWtwMkQhfNCOTYlLfS1BR-_44e6OuObQt9h2ezwI9KI7kKzuKxXeuj1UlHIxosRLwQQE8OxZKGi4fX3c_YFL5pfSSPvCNEnIZbZMrEpdHyUwDZF_WYQ2RYBBdHLdHQnDYPRECo1BEqQxcZOyAeaMyfG7kwufXBi6rWHUtbeg606HpfgJX0uuZAN8cQiANu5PdLlAcaa7fxg44DdFFO',
  surya: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgwEbxu9Hyq1rCjBa_M92N0i6XcnZ1lDcy0DAP3VPzJGrlCJsbzMOhG-IMd4bKvZJVjXrAjam-ClxGLTHvoS3PAPMhxHqMST1HcLI-4HV9N6rJVjpVcrSX8wl5DILbVYX8XXbXXVtNtZmDKHE2t2EwUotcdkNScUFd_Thiu7qmdJUjwzfLDT7heolmbYfOUS9kkAhfEECrgoL0K0vX7Z3an7P-KT6G0TzregNvUBJpcDcICNW7B7pyNpzCimhfb2yqCvnTohCenhWt',
  rina: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0yx9Im3kxsRA3_ztADmbW9VWYtQGFmA-iF5IQ8KmTfE4n8yE1jX40QxQqvfF5-K0Sx9WjjO_OtodH1R7vwWE7p61FWhZNBvOIIu5lWB_xQQuUicBiEDXE2ZgecdI5ghfBsxab8GoQ0qEshk97LnpfhBfuoa8rinGjGjgYFil4cHXgGjLHB7oMhC-75ZtmqQKTQx8bRvaA0p1WDEANhxWtTISkJloOnq0MgcjSWdlZUCi7xzNFcEbt3sMrJXgP8qoPqOwQYf4f53XR',
  fauzan: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUByvwwSkKe9Vcdjbqz4D16Y4svYyqorJXHSZDCjfa2dW1Xt5N5V9K5Dh_KxzUXLuud3DCQJWUVqE348mliWiyGv6vb0uZXDHbm56t49T-Ri_y9to0yX39JsgcmxMC4MCqpbsenGYtgnODfROAfp5ZFp8UHU9Tfoh_5Medt1b-Jhd38yeWtaGwRK575jLPtlEl1NTbwAvExMiVXAWDcBLcxXlGGOl0UGbyFGgk9HbcEqdHwb9ShAbjx2xsqdPBD2rHj9aaVXpW9Z6k',
  dosenDetail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXHSu0Hx7SrbPx_sUJYi4SUpn5XrGVdsF_QceIfamc7mJLE_6g89nrmpFM0b-97OK_lKfS3stb9wg2Id9bS_h2cpvL9LjcXnGGzFFzKaFSvjrzE7Q2eJyvKS_BmN4NAbP_k_dsggAyLkeElti1i-Uv_JofLR1LWBoqVXmLKGNqRZ4ybfUxfDhx2FjRiaGI4qeD4qNRhoSu9oSH8yG_hX5OpcKJQ8flr5d-VNkOj3forcGuT53N2cCJL8wjNF3PGN6T6AOLwJzpmggv',
  news1: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGb2_O3e4lsS8UklPhkKFGcOJa_fq2kInWNtv2oGX4sLW2klZ53oee_zxJlnVQDX5pBiH8JALuw4veP9_WqhitH-TnV2AzK3iNeMmv584jCPTml3eYjtqkggiBsBOSaoFMrv9ADxqNuNhEGz-3IUhM9_KGwUDIxYy_iQnkRa11OITT3M-LnANwtMLBUtsI0ZYRfa-4EbJYQV5BrmGEWQYvFwtUvihrV8zwXKnyOCaXiBXyCbsaODNpBB4AtfGtYNb6idsmyZGFWWu5',
  news2: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuJtgo95FqkCt-KZpWVkCRsPFdwmaZ5NCttInHn64ZTW_G14GWgQptb4Ea3DoAedDA-m0wLdESTD0Q-cMaltZ5okHncmAcqt0UW73cKsg89E1eV7q_hd9Zo17wD-h9ftUXcu_o5EZ9cG5_pe392dVcCb7uT4TD4sI3pdS8BVUVqgRZmM0-tF-r-Ida9vfMBlofM90RvyHymH1tHqaM5pdRIbik9HeSumIni1hJXeOusm60cD9ddE5EqJgPbSmDiY1Nj_pIT-wBkCM3',
  news3: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHNmP1rPc0_qQ11vlhKmdorSiLdqyJQMF7HDvFxZR6q1eHT4c5mIAcOOsCPek3C5Advt6sXCQUQ1ImxinhinTrUat5log-XGJOs19OgHXWIxwJYdSbGXBctw_PC_5XUXC4LPKbV7w5WYA1tW5BGkOfl0ViL37Bw-fhlgLPNdhmPcGMvj3_GIRVDz6LDik2JY5_Mkp9xiE38mcmUBVk6AeBauIlpzwkwAVtLaY_r_uHXHzUeDA6eCX9jX2CPsgZYmSUUFOiqm5AqGTS',
};

export const activities = [
  { id: '1', title: 'Pendampingan irigasi pintar bersama kelompok tani', location: 'Lembah Anai', caption: 'Dosen dan mitra memetakan titik sensor serta kebutuhan air.', image: images.news3 },
  { id: '2', title: 'Pelatihan digital untuk pelaku UMKM lokal', location: 'Limau Manis', caption: 'Penguatan pemasaran dan pencatatan usaha berbasis digital.', image: images.news1 },
  { id: '3', title: 'Penerapan teknologi tepat guna di nagari', location: 'Kabupaten Agam', caption: 'Kolaborasi kampus dan masyarakat untuk solusi berkelanjutan.', image: images.news2 },
];

export const submissions = [
  {
    id: 'umkm',
    title: 'Digitalisasi UMKM Limau Manis',
    partner: 'Mitra Usaha Bersama',
    lecturerId: 'rina',
    audience: 'dosen' as const,
    decisionPending: true,
    category: 'Digitalisasi UMKM',
    location: 'Limau Manis, Padang',
    budget: 'Rp18.000.000',
    presentationLabel: 'Perlu ditinjau',
    description: 'Penguatan pemasaran digital dan pencatatan usaha untuk pelaku UMKM di Limau Manis agar mampu bersaing di pasar lokal.',
    attachments: [{ name: 'Proposal_Digitalisasi_UMKM.pdf', size: '1.2 MB', kind: 'pdf' as const }],
  },
  {
    id: 'irigasi',
    title: 'Sistem Irigasi Pintar',
    partner: 'Kelompok Tani Lembah Anai',
    lecturerId: 'surya',
    audience: 'both' as const,
    decisionPending: true,
    category: 'Pertanian & Pangan',
    location: 'Lembah Anai, Tanah Datar',
    budget: 'Rp25.000.000',
    presentationLabel: 'Menunggu keputusan',
    description: 'Kelompok tani membutuhkan sistem irigasi berbasis sensor untuk mengurangi pemborosan air saat musim kemarau dan menjaga kelembapan tanah secara konsisten.',
    attachments: [{ name: 'Proposal_Awal_Irigasi.pdf', size: '1.8 MB', kind: 'pdf' as const }],
  },
];

export const news = [
  { id: '1', category: 'Riset', title: 'Simposium Riset Nasional 2024 Dibuka Hari Ini', meta: '12 Okt 2024 · 3 menit', image: images.news1 },
  { id: '2', category: 'Pendanaan', title: 'Pendanaan Hibah Riset Internal Batch II Telah Diumumkan', meta: '10 Okt 2024 · 2 menit', image: images.news2 },
  { id: '3', category: 'Kolaborasi', title: 'Pendaftaran Program Merdeka Belajar untuk Mitra', meta: '8 Okt 2024 · 4 menit', image: images.news3 },
];

export const lecturers = [
  { id: 'surya', name: 'Prof. Dr. Surya Darma', faculty: 'Fakultas Teknologi Informasi', program: 'Sistem Informasi', bio: 'Ahli dalam pengembangan sistem informasi perusahaan dan tata kelola TI.', expertise: ['Enterprise Systems', 'IT Governance'], image: images.surya },
  { id: 'rina', name: 'Dr. Rina Fitriana', faculty: 'Fakultas Teknologi Informasi', program: 'Teknik Komputer', bio: 'Penelitian fokus pada IoT dan jaringan sensor untuk pertanian cerdas.', expertise: ['IoT', 'Wireless Sensors', 'Smart Agriculture'], image: images.rina },
  { id: 'fauzan', name: 'Ahmad Fauzan, M.Kom', faculty: 'Fakultas Teknologi Informasi', program: 'Informatika', bio: 'Spesialisasi rekayasa perangkat lunak agile dan aplikasi mobile.', expertise: ['Software Engineering', 'Mobile Dev'], image: images.fauzan },
];

export const conversations = [
  { id: 'surya', name: 'Prof. Dr. Surya Darma', time: '10:42', preview: 'Revisi bab 3 sudah saya baca, tolong perbaiki bagian metodologi.', unread: 2, image: images.surya },
  { id: 'rina', name: 'Dr. Rina Fitriana', time: 'Kemarin', preview: 'Jadwal pendampingan minggu depan diundur ke hari Rabu.', unread: 0, image: images.rina },
  { id: 'fauzan', name: 'Ahmad Fauzan, M.Kom', time: 'Senin', preview: 'Makasih banyak ya catatannya!', unread: 0, image: images.fauzan },
];

export const notifications = [
  { id: '1', title: 'Submission diterima', body: 'Dr. Surya Darma menerima pengajuan Sistem Irigasi Pintar. Project baru telah dibuat.', time: 'Baru saja', read: false, target: { type: 'submission' as const, id: 'irigasi' } },
  { id: '2', title: 'Pesan dari Prof. Dr. Surya Darma', body: 'Tolong perbaiki bagian metodologi sesuai catatan terbaru.', time: '10:30', read: false, target: { type: 'conversation' as const, id: 'surya' } },
  { id: '3', title: 'Logbook menunggu tinjauan', body: 'Catatan kegiatan survei sistem irigasi berhasil dikirim.', time: 'Kemarin', read: false, target: { type: 'project' as const, id: 'irigasi' } },
  { id: '4', title: 'Permintaan penyelesaian', body: 'Pendampingan Digitalisasi UMKM memasuki tahap permintaan penyelesaian.', time: 'Kemarin', read: false, target: { type: 'project' as const, id: 'umkm-pendampingan' } },
  { id: '5', title: 'Logbook ditinjau', body: 'Catatan penyusunan laporan komposisi tanah telah ditinjau dosen.', time: '2 hari lalu', read: true, target: { type: 'project' as const, id: 'irigasi' } },
  { id: '6', title: 'Pengingat pendampingan', body: 'Sesi pendampingan mingguan dijadwalkan ulang.', time: '21 Okt', read: true, target: null },
  { id: '7', title: 'Project selesai', body: 'Project pendampingan UMKM telah ditandai selesai oleh dosen.', time: '21 Okt', read: true, target: { type: 'project' as const, id: 'umkm-pendampingan' } },
  { id: '8', title: 'Pesan dari Dr. Rina Fitriana', body: 'Materi pendampingan sudah saya kirim melalui email.', time: '20 Okt', read: true, target: { type: 'conversation' as const, id: 'rina' } },
  { id: '9', title: 'Pembaruan sistem', body: 'Aplikasi diperbarui dengan perbaikan stabilitas.', time: '18 Okt', read: true, target: null },
];

export type ProjectFixture = {
  id: string;
  title: string;
  partner: string;
  lecturerId: string;
  lecturer: string;
  progress: number;
  status: ProjectStatus;
  category: string;
  description: string;
};

/** Dua fixture memuat status berbeda agar matrix action teruji visualnya. */
export const projects: ProjectFixture[] = [
  {
    id: 'irigasi',
    title: 'Pengembangan Sistem Irigasi Pintar',
    partner: 'Kelompok Tani Lembah Anai',
    lecturerId: 'surya',
    lecturer: 'Prof. Dr. Surya Darma',
    progress: 65,
    status: 'active',
    category: 'Pertanian & Pangan',
    description: 'Perancangan sistem irigasi berbasis sensor untuk mengoptimalkan penggunaan air pada lahan pertanian mitra.',
  },
  {
    id: 'umkm-pendampingan',
    title: 'Pendampingan Digitalisasi UMKM',
    partner: 'Mitra Usaha Bersama',
    lecturerId: 'rina',
    lecturer: 'Dr. Rina Fitriana',
    progress: 90,
    status: 'completion_requested',
    category: 'Digitalisasi UMKM',
    description: 'Pendampingan pemasaran digital dan pencatatan usaha untuk pelaku UMKM hingga laporan akhir.',
  },
];

export const logbooks = [
  { id: '1', projectId: 'irigasi', by: 'Anda', title: 'Survei Sistem Irigasi', place: 'Lembah Anai', date: 'Jumat, 13 Okt', time: '09.00 - 11.30', status: 'accepted' as const, label: 'Terverifikasi', detail: 'Observasi titik sumber air dan pengukuran awal kebutuhan sensor.' },
  { id: '2', projectId: 'irigasi', by: 'Dosen pendamping', title: 'Penyusunan Laporan Komposisi Tanah', place: 'Laboratorium Fakultas Pertanian', date: 'Rabu, 11 Okt', time: '14.00 - 16.00', status: 'pending' as const, label: 'Menunggu', detail: 'Kompilasi data sampel tanah bersama tim dosen.' },
];
