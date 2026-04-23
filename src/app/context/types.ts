import type { ReactNode } from 'react';

export type ColorScheme =
  | 'default'
  | 'blackOnWhite'
  | 'whiteOnBlack'
  | 'blackOnBlue';

export type LetterSpacing = 'standard' | 'medium' | 'large';
export type LineHeight = 'standard' | 'medium' | 'large';
export type FontFamilyMode = 'sans' | 'serif';

export interface AccessibilityState {
  isAccessible: boolean;
  fontSize: number;
  colorScheme: ColorScheme;

  letterSpacing: LetterSpacing;
  lineHeight: LineHeight;
  fontFamilyMode: FontFamilyMode;
  embeddedEnabled: boolean;

  toggleAccessible: () => void;
  setColorScheme: (schema: ColorScheme) => void;

  increaseFont: () => void;
  decreaseFont: () => void;

  setLetterSpacing: (v: LetterSpacing) => void;
  setLineHeight: (v: LineHeight) => void;
  setFontFamilyMode: (v: FontFamilyMode) => void;
  setEmbeddedEnabled: (v: boolean) => void;

  resetAccessibility: () => void;
}

export interface AccessibilityProviderProps {
  children: ReactNode;
}
