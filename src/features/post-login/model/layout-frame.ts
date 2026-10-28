/** Gutter horizontal standar seluruh workspace post-login. */
export const WORKSPACE_GUTTER = 20;

/** Gutter horizontal standar untuk app bar autentikasi. */
export const AUTH_APP_BAR_GUTTER = 16;

/** Radius/clipping native untuk WorkHeader; tidak bergantung interop className. */
export function workHeaderChromeStyle() {
  return {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden' as const,
  };
}
