export const productColors: Record<string, string> = {
  black: '#1f2020',
  white: '#f9f6ef',
  red: '#ba0c2e',
  green: '#aee1cd',
  yellow: '#ffe681',
  purple: '#d1cdda',
  blue: '#215e7c',
  pink: '#faddd7',
  coral: '#ee7762',
  gold: '#f9e5c9',
  silver: '#e3e4e5',
  graphite: '#54524f',
  midnight: '#232a31',
  starlight: '#faf6f2',
  rosegold: '#e6c7c2',
  skyblue: '#c9dcea',
  sierrablue: '#a7c1d9',
  spacegray: '#535150',
  spaceblack: '#403e3d',
  midnightgreen: '#4e5851',
};

export const normalizeColor = (color: string) => color.replace(/[\s-]/g, '');

export const getProductColor = (color: string) =>
  productColors[normalizeColor(color)] ?? color;
