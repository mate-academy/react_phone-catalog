const colorMap: Record<string, string> = {
  black: '#2b2b2e',
  white: '#f4f4f1',
  mistblue: '#b9cbd9',
  sage: '#b8c4a9',
  lavender: '#cfc4e0',
  spaceblack: '#2c2c2e',
  cloudwhite: '#f2f1ee',
  lightgold: '#e6d5b0',
  skyblue: '#b8d4ea',
  silver: '#dcdde0',
  cosmicorange: '#e0793f',
  deepblue: '#2e4468',
  softpink: '#f2cfd6',
  blue: '#9bb7d4',
  purple: '#c3b6dd',
  starlight: '#efe9dc',
  spacegray: '#58585b',
  midnight: '#222a3a',
  jetblack: '#1c1c1e',
  rosegold: '#e8c4b8',
  natural: '#cbc5b8',
  pink: '#f0b9cb',
  green: '#a8d0b4',
  yellow: '#f2d56b',
  orange: '#ee9a5d',
  darkbronze: '#4a3b2a',
  burgundy: '#5a2330',
  glacier: '#b9d3e6',
  nightsky: '#1b2233',
  starwhite: '#f1efe9',
  blush: '#f2c9c4',
  citrus: '#e8e08a',
  indigo: '#4a5a9c',
  silverred: '#ba0c2f',
  coral: '#ee7762',
  gold: '#f4e8ce',
  graphite: '#5c5b57',
  midnightgreen: '#4e5851',
  red: '#ba0c2f',
  sierrablue: '#a7c1d9',
  deeppurple: '#5f4b8b',
};

const normalize = (color: string) => color.toLowerCase().replace(/[\s-]+/g, '');

export const getColorValue = (color: string) =>
  colorMap[normalize(color)] ?? color;

const names: Record<string, string> = {
  mistblue: 'Mist Blue',
  spaceblack: 'Space Black',
  cloudwhite: 'Cloud White',
  lightgold: 'Light Gold',
  skyblue: 'Sky Blue',
  cosmicorange: 'Cosmic Orange',
  deepblue: 'Deep Blue',
  softpink: 'Soft Pink',
  spacegray: 'Space Gray',
  jetblack: 'Jet Black',
  rosegold: 'Rose Gold',
  midnightgreen: 'Midnight Green',
  sierrablue: 'Sierra Blue',
  deeppurple: 'Deep Purple',
  darkbronze: 'Dark Bronze',
  nightsky: 'Night Sky',
  starwhite: 'Star White',
  silverred: 'Silver (RED)',
};

export const getColorName = (color: string) => {
  const key = normalize(color);

  return names[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
};
