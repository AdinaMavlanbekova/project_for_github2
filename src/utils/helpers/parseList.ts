export const parseList = (value?: string | null): string[] => {
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed))
      return parsed.map((x) => String(x).trim()).filter(Boolean);
  } catch {
    //
  }

  return value
    .split(/\r?\n|;/g)
    .map((s) => s.trim())
    .filter(Boolean);
};
