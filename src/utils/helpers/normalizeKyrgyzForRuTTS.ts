export const normalizeKyrgyzForRuTTS = (text: string): string => {
  const map: Record<string, string> = {
    ң: 'н',
    Ң: 'Н',

    ө: 'ё',
    Ө: 'Ё',

    ү: 'ю',
    Ү: 'Ю',
  };

  return text.replace(/[ңҢөӨүҮ]/g, (ch) => map[ch] ?? ch).normalize('NFC');
};

export const hasKgLetters = (text: string) => /[ңҢөӨүҮ]/.test(text);
