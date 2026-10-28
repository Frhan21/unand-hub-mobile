/**
 * Model inbox notifikasi. Target hanya mengizinkan tiga jenis yang benar-
 * benar punya route; target null/unsupported tidak pernah menavigasi.
 * Unread inbox dihitung terpisah dari unread badge percakapan chat.
 */

export type NotificationTargetType = 'submission' | 'project' | 'conversation';

export interface NotificationTarget {
  type: NotificationTargetType;
  id: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  target: NotificationTarget | null;
}

export type NotificationFilter = 'Semua' | 'Belum dibaca' | 'Pengajuan' | 'Project' | 'Pesan';

/** Filter lokal client-side — bekerja langsung terhadap item, bukan server. */
export const NOTIFICATION_FILTERS: NotificationFilter[] = [
  'Semua',
  'Belum dibaca',
  'Pengajuan',
  'Project',
  'Pesan',
];

export interface NotificationTargetInventory {
  submission: readonly string[];
  project: readonly string[];
  conversation: readonly string[];
}

/** Supported target juga harus ada pada inventory fixture/hasil API. */
export function notificationTargetAvailable(
  target: NotificationTarget | null,
  inventory: NotificationTargetInventory,
): boolean {
  if (!target) return false;
  const ids = inventory[target.type];
  return Array.isArray(ids) && ids.includes(target.id);
}

/** Route typed untuk target valid; selain itu `null` (jangan navigasi). */
export function notificationTargetHref(target: NotificationTarget | null):
  | { pathname: '/submission/[id]' | '/project/[id]' | '/chat/[id]'; params: { id: string } }
  | null {
  if (!target) return null;
  switch (target.type) {
    case 'submission':
      return { pathname: '/submission/[id]', params: { id: target.id } };
    case 'project':
      return { pathname: '/project/[id]', params: { id: target.id } };
    case 'conversation':
      return { pathname: '/chat/[id]', params: { id: target.id } };
    default:
      return null;
  }
}

export function filterNotifications(items: NotificationItem[], filter: NotificationFilter): NotificationItem[] {
  switch (filter) {
    case 'Belum dibaca':
      return items.filter((entry) => !entry.read);
    case 'Pengajuan':
      return items.filter((entry) => entry.target?.type === 'submission');
    case 'Project':
      return items.filter((entry) => entry.target?.type === 'project');
    case 'Pesan':
      return items.filter((entry) => entry.target?.type === 'conversation');
    default:
      return items;
  }
}

/** Unread inbox — tidak termasuk unread badge percakapan chat. */
export function unreadCount(items: NotificationItem[]): number {
  return items.filter((entry) => !entry.read).length;
}

/** Potongan halaman untuk "muat lebih banyak" — tetap pure agar teruji. */
export function paginateNotifications(items: NotificationItem[], page: number, pageSize: number): NotificationItem[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
