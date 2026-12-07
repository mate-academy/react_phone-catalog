const COLOR_HEX: Record<string, string> = {
  black: '#1f2020',
  spaceblack: '#3b3b3c',
  spacegray: '#4c4c4c',
  graphite: '#54524f',
  midnight: '#232a31',
  midnightgreen: '#5f7170',
  silver: '#f0f0f0',
  white: '#f9f9f9',
  starlight: '#f9f3ee',
  gold: '#fcdbc1',
  rosegold: '#e6c7c2',
  pink: '#fad4d8',
  coral: '#ee7762',
  red: '#ba0c2e',
  yellow: '#ffe681',
  green: '#aee1cd',
  blue: '#9bb5ce',
  sierrablue: '#9bb5ce',
  skyblue: '#aad6ec',
  purple: '#b8afe6',
};

const FALLBACK_COLOR = '#e2e6e9';

export const getColorHex = (color: string): string => {
  const key = color.toLowerCase().replace(/[\s-]/g, '');

  return COLOR_HEX[key] ?? FALLBACK_COLOR;
};
