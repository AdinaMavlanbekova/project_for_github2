export const onlyDigits = (v: string): string => v.replace(/\D/g, '');

export const normalizePhone = (raw: string) => {
  const digits = onlyDigits(raw);

  if (!digits) return '';
  if (digits.length < 3) return '+996';

  let normalized = digits.startsWith('996')
    ? digits
    : '996' + digits.replace(/^996/, '');
  normalized = normalized.slice(0, 12);

  return `+${normalized}`;
};

export const formatKgPhone = (value: string): string => {
  const digits = onlyDigits(value);

  if (!digits) return '';

  if (!digits.startsWith('996')) return '+996';

  const rest = digits.slice(3);
  const parts = [rest.slice(0, 3), rest.slice(3, 6), rest.slice(6, 9)].filter(
    Boolean,
  );

  return `+996 ${parts.join(' ')}`.trim();
};

export const isValidPhone = (phone: string) =>
  /^\+996\d{9}$/.test(phone.replace(/\s/g, ''));

export const formatWithSpaces = (v: string): string => {
  if (!v) return '';
  return Number(v).toLocaleString('ru-RU');
};
