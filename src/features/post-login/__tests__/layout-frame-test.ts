import {
  AUTH_APP_BAR_GUTTER,
  WORKSPACE_GUTTER,
  workHeaderChromeStyle,
} from '@/features/post-login/model/layout-frame';

describe('shared mobile frame', () => {
  test('workspace memakai gutter 20dp agar header sejajar dengan isi layar', () => {
    expect(WORKSPACE_GUTTER).toBe(20);
  });

  test('auth app bar memakai gutter 16dp untuk kontrol navigasi', () => {
    expect(AUTH_APP_BAR_GUTTER).toBe(16);
  });

  test('WorkHeader menerapkan radius dan clipping lewat native style', () => {
    expect(workHeaderChromeStyle()).toEqual({
      borderBottomLeftRadius: 28,
      borderBottomRightRadius: 28,
      overflow: 'hidden',
    });
  });
});
