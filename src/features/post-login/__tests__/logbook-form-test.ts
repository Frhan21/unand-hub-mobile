import { isValidLogbookDate, isValidLogbookTime } from '@/features/post-login/model/logbook-form';

describe('isValidLogbookDate', () => {
  test('menerima format kontrak YYYY-MM-DD', () => {
    expect(isValidLogbookDate('2026-10-13')).toBe(true);
  });

  test('menolak format lain dan tanggal tidak valid', () => {
    expect(isValidLogbookDate('13/10/2026')).toBe(false);
    expect(isValidLogbookDate('13 Okt 2026')).toBe(false);
    expect(isValidLogbookDate('2026-13-01')).toBe(false);
    expect(isValidLogbookDate('2026-02-30')).toBe(false);
    expect(isValidLogbookDate('')).toBe(false);
  });
});

describe('isValidLogbookTime', () => {
  test('menerima format kontrak HH:mm', () => {
    expect(isValidLogbookTime('09:00')).toBe(true);
    expect(isValidLogbookTime('23:59')).toBe(true);
    expect(isValidLogbookTime('00:00')).toBe(true);
  });

  test('menolak jam/menit di luar rentang dan format lain', () => {
    expect(isValidLogbookTime('24:00')).toBe(false);
    expect(isValidLogbookTime('09:60')).toBe(false);
    expect(isValidLogbookTime('9:00')).toBe(false);
    expect(isValidLogbookTime('09.00')).toBe(false);
    expect(isValidLogbookTime('')).toBe(false);
  });
});
