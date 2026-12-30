export const normalizeColor = (color: string) =>
  color.trim().toLowerCase().replace(/\s+/g, '-');

const COLOR_HEX: Record<string, string> = {
  black: '#1f2020',
  blue: '#215e7c',
  coral: '#ee7762',
  gold: '#fcdbc1',
  graphite: '#5c5b57',
  green: '#aee1cd',
  midnight: '#171e27',
  midnightgreen: '#5f7170',
  pink: '#fae0d8',
  purple: '#d1cdda',
  red: '#ba0c2e',
  'rose-gold': '#e6c7c2',
  rosegold: '#e6c7c2',
  sierrablue: '#9bb5ce',
  silver: '#e2e4e1',
  'sky-blue': '#cee3f6',
  'space-gray': '#4c4c4c',
  spaceblack: '#403e3d',
  spacegray: '#4c4c4c',
  starlight: '#f9f3ee',
  white: '#f9f6ef',
  yellow: '#ffe681',
};

export const getColorHex = (color: string) =>
  COLOR_HEX[normalizeColor(color)] ?? '#b4bdc3';
