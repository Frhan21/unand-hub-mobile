/**
 * Validasi format field logbook sesuai kontrak terdokumentasi:
 * tanggal `YYYY-MM-DD` dan waktu `HH:mm`. Nilai tetap harus diverifikasi
 * server saat integrasi aktif — validator ini mencegah input salah format.
 */

const DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isValidLogbookDate(value: string): boolean {
  const match = DATE_PATTERN.exec(value);
  if (!match) return false;

  const [, year, month, day] = match;
  const date = new Date(`${year}-${month}-${day}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return false;

  return (
    date.getUTCFullYear() === Number(year) &&
    date.getUTCMonth() + 1 === Number(month) &&
    date.getUTCDate() === Number(day)
  );
}

const TIME_PATTERN = /^([0-1]\d|2[0-3]):([0-5]\d)$/;

export function isValidLogbookTime(value: string): boolean {
  return TIME_PATTERN.test(value);
}
