export type Lang = 'ru' | 'ky' | 'en';

export interface HeaderProps {
  onOpenPanel: () => void;
}

export type NavItem = { path: string; label: string };
