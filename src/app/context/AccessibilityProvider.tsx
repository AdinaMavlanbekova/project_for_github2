import { AccessibilityContext } from './AccessibilityContext';
import { useEffect, useState, type FC } from 'react';
import type {
  ColorScheme,
  AccessibilityProviderProps,
  LetterSpacing,
  LineHeight,
  FontFamilyMode,
} from './types';

const baseFont = 16;
const defaultColorScheme: ColorScheme = 'default';
const defaultLetterSpacing: LetterSpacing = 'standard';
const defaultLineHeight: LineHeight = 'standard';
const defaultFontFamilyMode: FontFamilyMode = 'sans';
const defaultEmbeddedEnabled = true;

const STORAGE_KEY = 'abiyir_accessibility_v1';

type StoredAccessibility = {
  isAccessible: boolean;
  fontSize: number;
  colorScheme: ColorScheme;
  letterSpacing: LetterSpacing;
  lineHeight: LineHeight;
  fontFamilyMode: FontFamilyMode;
  embeddedEnabled: boolean;
};

const loadFromStorage = (): StoredAccessibility | null => {
  try {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredAccessibility;
  } catch {
    return null;
  }
};

export const AccessibilityProvider: FC<AccessibilityProviderProps> = ({
  children,
}) => {
  const stored = loadFromStorage();

  const [isAccessible, setIsAccessible] = useState(
    stored?.isAccessible ?? false,
  );
  const [fontSize, setFontSize] = useState(stored?.fontSize ?? baseFont);
  const [colorScheme, setColorScheme] = useState<ColorScheme>(
    stored?.colorScheme ?? defaultColorScheme,
  );
  const [letterSpacing, setLetterSpacing] = useState(
    stored?.letterSpacing ?? defaultLetterSpacing,
  );
  const [lineHeight, setLineHeight] = useState(
    stored?.lineHeight ?? defaultLineHeight,
  );
  const [fontFamilyMode, setFontFamilyMode] = useState(
    stored?.fontFamilyMode ?? defaultFontFamilyMode,
  );
  const [embeddedEnabled, setEmbeddedEnabled] = useState(
    stored?.embeddedEnabled ?? defaultEmbeddedEnabled,
  );

  const toggleAccessible = () => setIsAccessible((prev) => !prev);

  const increaseFont = () => setFontSize((prev) => Math.min(prev + 1, 38));
  const decreaseFont = () => setFontSize((prev) => Math.max(prev - 1, 16));

  const saveToStorage = (data: StoredAccessibility) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      //
    }
  };

  const resetAccessibility = () => {
    setIsAccessible(false);
    setFontSize(baseFont);
    setColorScheme(defaultColorScheme);

    setLetterSpacing(defaultLetterSpacing);
    setLineHeight(defaultLineHeight);
    setFontFamilyMode(defaultFontFamilyMode);
    setEmbeddedEnabled(defaultEmbeddedEnabled);

    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const root = document.documentElement;

    root.setAttribute('data-accessible', isAccessible ? 'true' : 'false');
    root.setAttribute('data-color-scheme', colorScheme);
    root.style.fontSize = `${fontSize}px`;

    root.setAttribute('data-letter-spacing', letterSpacing);
    root.setAttribute('data-line-height', lineHeight);
    root.setAttribute('data-font-family', fontFamilyMode);
    root.toggleAttribute('data-embedded-off', !embeddedEnabled);

    saveToStorage({
      isAccessible,
      fontSize,
      colorScheme,
      letterSpacing,
      lineHeight,
      fontFamilyMode,
      embeddedEnabled,
    });
  }, [
    isAccessible,
    colorScheme,
    fontSize,
    letterSpacing,
    lineHeight,
    fontFamilyMode,
    embeddedEnabled,
  ]);

  return (
    <AccessibilityContext.Provider
      value={{
        isAccessible,
        fontSize,
        toggleAccessible,
        colorScheme,
        setColorScheme,
        increaseFont,
        decreaseFont,
        resetAccessibility,

        letterSpacing,
        setLetterSpacing,
        lineHeight,
        setLineHeight,
        fontFamilyMode,
        setFontFamilyMode,
        embeddedEnabled,
        setEmbeddedEnabled,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};
