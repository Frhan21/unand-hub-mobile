import {
  DIRECTORY_ALL,
  directoryFilters,
  filterLecturers,
  type LecturerDirectoryItem,
} from '@/features/post-login/model/dosen-directory';

const items: LecturerDirectoryItem[] = [
  { id: 'surya', name: 'Prof. Dr. Surya Darma', faculty: 'Fakultas Teknologi Informasi', program: 'Sistem Informasi', bio: 'Sistem informasi perusahaan.', expertise: ['Enterprise Systems', 'IT Governance'], image: null },
  { id: 'rina', name: 'Dr. Rina Fitriana', faculty: 'Fakultas Teknologi Informasi', program: 'Teknik Komputer', bio: 'IoT dan jaringan sensor.', expertise: ['IoT', 'Wireless Sensors'], image: null },
  { id: 'fauzan', name: 'Ahmad Fauzan, M.Kom', faculty: 'Fakultas Teknologi Informasi', program: 'Informatika', bio: 'Rekayasa perangkat lunak.', expertise: ['Software Engineering'], image: null },
];

describe('filterLecturers', () => {
  test('kueri nama cocok tanpa memperhatikan besar-kecil huruf', () => {
    const shown = filterLecturers(items, 'rina', DIRECTORY_ALL);

    expect(shown.map((item) => item.id)).toEqual(['rina']);
  });

  test('kueri kepakaran ikut menyaring', () => {
    const shown = filterLecturers(items, 'iot', DIRECTORY_ALL);

    expect(shown.map((item) => item.id)).toEqual(['rina']);
  });

  test('filter kepakaran membatasi daftar tanpa kueri', () => {
    const shown = filterLecturers(items, '', 'IoT');

    expect(shown.map((item) => item.id)).toEqual(['rina']);
  });

  test('kueri dan filter bekerja bersamaan', () => {
    expect(filterLecturers(items, 'surya', 'IoT')).toEqual([]);
    expect(filterLecturers(items, 'surya', DIRECTORY_ALL).map((item) => item.id)).toEqual(['surya']);
  });

  test('tanpa kueri dan filter semua, seluruh dosen tampil', () => {
    expect(filterLecturers(items, '', DIRECTORY_ALL)).toHaveLength(3);
  });
});

describe('directoryFilters', () => {
  test('dimulai dengan opsi Semua Bidang lalu gabungan unik fakultas dan kepakaran', () => {
    const filters = directoryFilters(items);

    expect(filters[0]).toBe(DIRECTORY_ALL);
    expect(filters).toContain('Fakultas Teknologi Informasi');
    expect(filters).toContain('IoT');
    expect(new Set(filters).size).toBe(filters.length);
    expect(filters).toHaveLength(1 + 1 + 5);
  });
});
