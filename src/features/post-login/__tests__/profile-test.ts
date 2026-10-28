import {
  missingProfileFields,
  profileFieldLabel,
  profileFieldSpecs,
  profileQuickLinks,
  type ProfileField,
} from '@/features/post-login/model/profile';
import type { AuthRole } from '@/services/auth-service';

describe('missingProfileFields', () => {
  test('Mitra mengikuti daftar canonical name/phone_number/agency_name/position/address', () => {
    const missing = missingProfileFields('mitra', {
      name: 'Budi Santoso',
      phone_number: '+6281234567890',
    });

    expect(missing).toEqual(['agency_name', 'position', 'address']);
  });

  test('field kosong atau hanya spasi dihitung missing', () => {
    const missing = missingProfileFields('mitra', {
      name: '  ',
      phone_number: '+6281234567890',
      agency_name: 'Kelompok Tani Lembah Anai',
      position: 'Ketua',
      address: 'Tanah Datar',
    });

    expect(missing).toEqual(['name']);
  });

  test('Mitra lengkap menghasilkan daftar kosong — tanpa persentase', () => {
    const missing = missingProfileFields('mitra', {
      name: 'Budi Santoso',
      phone_number: '+6281234567890',
      agency_name: 'Kelompok Tani Lembah Anai',
      position: 'Ketua',
      address: 'Tanah Datar, Sumatera Barat',
    });

    expect(missing).toEqual([]);
  });

  test('Dosen mewajibkan informasi akademik public-safe tanpa data privat', () => {
    const missing = missingProfileFields('dosen', { name: 'Dr. Rina Fitriana' });

    expect(missing).toEqual(['faculty', 'study_program', 'expertise']);
    expect(missing).not.toContain('phone_number');
    expect(missing).not.toContain('email');
  });
});

describe('profileFieldSpecs', () => {
  test('phone_number Mitra read-only karena menjadi identitas masuk OTP', () => {
    const specs = profileFieldSpecs('mitra');
    const phone = specs.find((spec) => spec.field === 'phone_number');

    expect(phone?.editable).toBe(false);
    expect(phone?.reason).toContain('masuk');
  });

  test('field Mitra lain tetap dapat disunting', () => {
    const specs = profileFieldSpecs('mitra');
    const editableFields = specs.filter((spec) => spec.editable).map((spec) => spec.field);

    expect(editableFields).toEqual(['name', 'agency_name', 'position', 'address']);
  });

  test('informasi akademik Dosen read-only, kepakaran tetap milik dosen', () => {
    const specs = profileFieldSpecs('dosen');
    const faculty = specs.find((spec) => spec.field === 'faculty');
    const program = specs.find((spec) => spec.field === 'study_program');
    const expertise = specs.find((spec) => spec.field === 'expertise');

    expect(faculty?.editable).toBe(false);
    expect(program?.editable).toBe(false);
    expect(expertise?.editable).toBe(true);
  });

  test('setiap field punya label Indonesia dan spesifikasi konsisten', () => {
    for (const role of ['mitra', 'dosen'] as AuthRole[]) {
      for (const spec of profileFieldSpecs(role)) {
        expect(spec.label.length).toBeGreaterThan(0);
        if (!spec.editable) expect(spec.reason).toBeTruthy();
      }
    }
  });
});

describe('profileQuickLinks', () => {
  test('Mitra: submission saya dan project saya', () => {
    const links = profileQuickLinks('mitra');

    expect(links.map((link) => link.href)).toEqual(['/submission', '/project']);
  });

  test('Dosen: antrian tinjauan dan project bimbingan mengarah ke route nyata', () => {
    const links = profileQuickLinks('dosen');

    expect(links.map((link) => link.href)).toEqual(['/submission', '/project']);
    expect(links.map((link) => link.label)).toEqual(['Antrian tinjauan', 'Project bimbingan']);
  });
});

describe('label field kanonik', () => {
  test('semua field daftar missing memiliki label untuk chip UI', () => {
    const fields: ProfileField[] = ['name', 'phone_number', 'agency_name', 'position', 'address', 'faculty', 'study_program', 'expertise'];

    for (const field of fields) {
      expect(profileFieldLabel(field)).toBeTruthy();
    }
  });
});
