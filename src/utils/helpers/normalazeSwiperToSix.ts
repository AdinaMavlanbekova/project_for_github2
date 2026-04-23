export const normalizeToSix = <T>(arr: T[]): T[] => {
  if (!arr.length) return [];
  if (arr.length >= 6) return arr;

  const result = [...arr];
  let i = 0;

  while (result.length < 6) {
    result.push(arr[i % arr.length]);
    i++;
  }

  return result;
};
