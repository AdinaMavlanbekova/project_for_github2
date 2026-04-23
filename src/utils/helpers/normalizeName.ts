export const normalizeName = (s: string): string => {
  const cleaned = s
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[^A-Za-zА-Яа-яЁё\s-]/g, '');

  if (!cleaned) return '';
  return cleaned[0].toUpperCase() + cleaned.slice(1);
};
