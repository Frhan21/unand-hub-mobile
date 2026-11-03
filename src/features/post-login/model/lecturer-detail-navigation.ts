type LecturerDetailNavigation = {
  canGoBack: () => boolean;
  back: () => void;
  replace: (href: '/dosen') => void;
};

export function navigateBackFromLecturerDetail(navigation: LecturerDetailNavigation) {
  if (navigation.canGoBack()) {
    navigation.back();
    return;
  }

  navigation.replace('/dosen');
}
