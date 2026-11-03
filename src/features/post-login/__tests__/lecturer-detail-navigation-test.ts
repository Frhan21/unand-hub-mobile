import { navigateBackFromLecturerDetail } from '@/features/post-login/model/lecturer-detail-navigation';

describe('navigasi kembali detail Dosen', () => {
  test('kembali ke layar sebelumnya saat riwayat tersedia', () => {
    const navigation = {
      canGoBack: jest.fn(() => true),
      back: jest.fn(),
      replace: jest.fn(),
    };

    navigateBackFromLecturerDetail(navigation);

    expect(navigation.back).toHaveBeenCalledTimes(1);
    expect(navigation.replace).not.toHaveBeenCalled();
  });

  test('mengganti route ke Direktori Dosen saat riwayat tidak tersedia', () => {
    const navigation = {
      canGoBack: jest.fn(() => false),
      back: jest.fn(),
      replace: jest.fn(),
    };

    navigateBackFromLecturerDetail(navigation);

    expect(navigation.replace).toHaveBeenCalledWith('/dosen');
    expect(navigation.back).not.toHaveBeenCalled();
  });
});
