import {
  filterNotifications,
  notificationTargetAvailable,
  notificationTargetHref,
  paginateNotifications,
  unreadCount,
  type NotificationItem,
} from '@/features/post-login/model/notifications';

const item = (overrides: Partial<NotificationItem> & { id: string }): NotificationItem => ({
  title: 'Judul',
  body: 'Isi notifikasi',
  time: 'Baru saja',
  read: false,
  target: null,
  ...overrides,
});

const items: NotificationItem[] = [
  item({ id: '1', title: 'Submission diterima', target: { type: 'submission', id: 'irigasi' } }),
  item({ id: '2', title: 'Pesan baru', target: { type: 'conversation', id: 'surya' }, time: '10:30' }),
  item({ id: '3', title: 'Logbook ditinjau', read: true, target: { type: 'project', id: 'irigasi' }, time: 'Kemarin' }),
  item({ id: '4', title: 'Sistem dirawat', read: true, time: '21 Okt' }),
];

describe('notificationTargetHref', () => {
  test('target submission/project/conversation menghasilkan route typed yang nyata', () => {
    expect(notificationTargetHref({ type: 'submission', id: 'irigasi' })).toEqual({
      pathname: '/submission/[id]',
      params: { id: 'irigasi' },
    });
    expect(notificationTargetHref({ type: 'project', id: 'irigasi' })).toEqual({
      pathname: '/project/[id]',
      params: { id: 'irigasi' },
    });
    expect(notificationTargetHref({ type: 'conversation', id: 'surya' })).toEqual({
      pathname: '/chat/[id]',
      params: { id: 'surya' },
    });
  });

  test('target null atau tipe tidak didukung tidak menavigasi', () => {
    expect(notificationTargetHref(null)).toBeNull();
    expect(notificationTargetHref({ type: 'announcement' as never, id: 'x' })).toBeNull();
  });
});

describe('notificationTargetAvailable', () => {
  const inventory = {
    submission: ['irigasi'],
    project: ['irigasi'],
    conversation: ['surya'],
  };

  test('target supported yang ada pada inventory tersedia', () => {
    expect(notificationTargetAvailable({ type: 'submission', id: 'irigasi' }, inventory)).toBe(true);
  });

  test('target null atau ID stale tidak tersedia', () => {
    expect(notificationTargetAvailable(null, inventory)).toBe(false);
    expect(notificationTargetAvailable({ type: 'project', id: 'hilang' }, inventory)).toBe(false);
  });
});

describe('filterNotifications', () => {
  test('Belum dibaca hanya memuat notifikasi belum dibaca', () => {
    const shown = filterNotifications(items, 'Belum dibaca');

    expect(shown.map((entry) => entry.id)).toEqual(['1', '2']);
  });

  test('filter kategori lokal bekerja terhadap target fixture', () => {
    expect(filterNotifications(items, 'Pengajuan').map((entry) => entry.id)).toEqual(['1']);
    expect(filterNotifications(items, 'Project').map((entry) => entry.id)).toEqual(['3']);
    expect(filterNotifications(items, 'Pesan').map((entry) => entry.id)).toEqual(['2']);
    expect(filterNotifications(items, 'Semua')).toHaveLength(4);
  });
});

describe('unreadCount', () => {
  test('menghitung inbox belum dibaca secara terpisah dari chat', () => {
    expect(unreadCount(items)).toBe(2);
    expect(unreadCount([])).toBe(0);
  });
});

describe('paginateNotifications', () => {
  test('halaman pertama memotong sesuai ukuran halaman', () => {
    const page = paginateNotifications(items, 1, 2);

    expect(page.map((entry) => entry.id)).toEqual(['1', '2']);
  });

  test('halaman melebihi isi menghasilkan daftar kosong', () => {
    expect(paginateNotifications(items, 3, 2)).toEqual([]);
  });
});
