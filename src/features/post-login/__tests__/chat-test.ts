import { CHAT_CAPABILITIES, filterConversations, type ConversationItem } from '@/features/post-login/model/chat';

const items: ConversationItem[] = [
  { id: 'surya', name: 'Dr. Budi Santoso', time: '10:42', preview: 'Revisi bab 3 sudah saya baca.', unread: 2, image: null },
  { id: 'rina', name: 'Dr. Rina Fitriana', time: 'Senin', preview: 'Makasih banyak catatannya!', unread: 0, image: null },
];

describe('CHAT_CAPABILITIES', () => {
  test('semua kemampuan live dinonaktifkan sampai CHAT-01 disetujui', () => {
    expect(CHAT_CAPABILITIES.liveDelivery).toBe(false);
    expect(CHAT_CAPABILITIES.calls).toBe(false);
    expect(CHAT_CAPABILITIES.presence).toBe(false);
    expect(CHAT_CAPABILITIES.attachments).toBe(false);
    expect(CHAT_CAPABILITIES.typingIndicator).toBe(false);
    expect(CHAT_CAPABILITIES.readReceipts).toBe(false);
    expect(CHAT_CAPABILITIES.groupConversations).toBe(false);
  });
});

describe('filterConversations', () => {
  test('mencari nama dan preview tanpa memperhatikan besar-kecil huruf', () => {
    const shown = filterConversations(items, 'rina');

    expect(shown.map((entry) => entry.id)).toEqual(['rina']);
    expect(filterConversations(items, 'revisi').map((entry) => entry.id)).toEqual(['surya']);
  });

  test('kueri kosong atau spasi menampilkan seluruh percakapan', () => {
    expect(filterConversations(items, '')).toHaveLength(2);
    expect(filterConversations(items, '   ')).toHaveLength(2);
  });

  test('tidak ada hasil menghasilkan array kosong untuk empty state', () => {
    expect(filterConversations(items, 'zzz')).toEqual([]);
  });
});
