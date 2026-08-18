export const getString = (value: unknown) => {
  if (value == 0) return '0';
  return value ? String(value) : '';
};
