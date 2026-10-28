/**
 * Kemampuan chat. Chat REST/WebSocket masih Draft (CHAT-01 belum
 * Approved) — seluruh kemampuan live dinonaktifkan dan UI dilarang
 * menawarkannya sebagai fitur nyata: tanpa panggilan, presence, grup,
 * lampiran, indikator mengetik, atau centang terkirim/dibaca.
 */
export const CHAT_CAPABILITIES = {
  /** Pengiriman/penerimaan live (WebSocket). */
  liveDelivery: false,
  calls: false,
  presence: false,
  attachments: false,
  typingIndicator: false,
  /** Centang terkirim/dibaca. */
  readReceipts: false,
  groupConversations: false,
} as const;

export interface ConversationItem {
  id: string;
  name: string;
  time: string;
  preview: string;
  unread: number;
  image?: string | null;
}

/** Pencarian lokal terhadap nama dan preview — siap dipetakan ke API. */
export function filterConversations(items: ConversationItem[], query: string): ConversationItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  return items.filter((entry) => `${entry.name} ${entry.preview}`.toLowerCase().includes(normalized));
}
