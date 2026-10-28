import type { AuthRole } from '@/services/auth-service';

/**
 * Field profil sesuai kontrak kanonik backend. Daftar `missing_fields`
 * Mitra persis: `name`, `phone_number`, `agency_name`, `position`,
 * `address` — kelengkapan ditampilkan sebagai field yang belum terisi,
 * bukan persentase hasil hardcode.
 */
export type ProfileField =
  | 'name'
  | 'phone_number'
  | 'email'
  | 'agency_name'
  | 'position'
  | 'address'
  | 'faculty'
  | 'study_program'
  | 'expertise';

export const PROFILE_FIELD_LABELS: Record<ProfileField, string> = {
  name: 'Nama lengkap',
  phone_number: 'Nomor WhatsApp',
  email: 'Email',
  agency_name: 'Institusi',
  position: 'Jabatan',
  address: 'Alamat',
  faculty: 'Fakultas',
  study_program: 'Program studi',
  expertise: 'Kepakaran',
};

export function profileFieldLabel(field: ProfileField): string {
  return PROFILE_FIELD_LABELS[field];
}

/** Field wajib per role — hanya data public-safe untuk Dosen. */
const REQUIRED_FIELDS: Record<AuthRole, ProfileField[]> = {
  mitra: ['name', 'phone_number', 'agency_name', 'position', 'address'],
  dosen: ['name', 'faculty', 'study_program', 'expertise'],
};

type ProfileValues = Partial<Record<ProfileField, string | null | undefined>>;

function isEmpty(value: string | null | undefined): boolean {
  return !value || !value.trim();
}

/** Daftar field kanonik yang belum terisi — sumber chip "lengkapi profil". */
export function missingProfileFields(role: AuthRole, values: ProfileValues): ProfileField[] {
  return REQUIRED_FIELDS[role].filter((field) => isEmpty(values[field]));
}

export interface ProfileFieldSpec {
  field: ProfileField;
  label: string;
  editable: boolean;
  /** Alasan read-only — wajib bila `editable === false`. */
  reason?: string;
}

const PHONE_READ_ONLY_REASON =
  'Nomor ini menjadi identitas masuk via OTP dan belum dapat diubah.';
const ACADEMIC_READ_ONLY_REASON =
  'Ditetapkan LPPM — penyuntingan menyusul setelah kontrak profil aktif.';

/**
 * Spesifikasi form edit per role. `phone_number` selalu read-only (identitas
 * masuk OTP); informasi akademik Dosen read-only karena ditetapkan LPPM;
 * sisanya dapat disunting — penyimpanan masih simulated sampai API profil
 * terverifikasi.
 */
export function profileFieldSpecs(role: AuthRole): ProfileFieldSpec[] {
  if (role === 'dosen') {
    return [
      { field: 'name', label: PROFILE_FIELD_LABELS.name, editable: true },
      { field: 'faculty', label: PROFILE_FIELD_LABELS.faculty, editable: false, reason: ACADEMIC_READ_ONLY_REASON },
      { field: 'study_program', label: PROFILE_FIELD_LABELS.study_program, editable: false, reason: ACADEMIC_READ_ONLY_REASON },
      { field: 'expertise', label: PROFILE_FIELD_LABELS.expertise, editable: true },
    ];
  }
  return [
    { field: 'name', label: PROFILE_FIELD_LABELS.name, editable: true },
    { field: 'phone_number', label: PROFILE_FIELD_LABELS.phone_number, editable: false, reason: PHONE_READ_ONLY_REASON },
    { field: 'agency_name', label: PROFILE_FIELD_LABELS.agency_name, editable: true },
    { field: 'position', label: PROFILE_FIELD_LABELS.position, editable: true },
    { field: 'address', label: PROFILE_FIELD_LABELS.address, editable: true },
  ];
}

export interface ProfileQuickLink {
  label: string;
  href: '/submission' | '/project';
}

/** Entri pintasan aktivitas per role — hanya route yang benar-benar ada. */
export function profileQuickLinks(role: AuthRole): ProfileQuickLink[] {
  if (role === 'dosen') {
    return [
      { label: 'Antrian tinjauan', href: '/submission' },
      { label: 'Project bimbingan', href: '/project' },
    ];
  }
  return [
    { label: 'Submission saya', href: '/submission' },
    { label: 'Project saya', href: '/project' },
  ];
}
