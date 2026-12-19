const COLORS: Record<string, string> = {
  black: '#1f2020',
  blue: '#5f7a94',
  coral: '#ee7762',
  gold: '#fcdbc1',
  graphite: '#41424c',
  green: '#aee1cd',
  midnight: '#171e27',
  midnightgreen: '#4e5851',
  pink: '#f9d6df',
  purple: '#b8afe6',
  red: '#ba0c2e',
  rosegold: '#e6c7c2',
  'rose gold': '#e6c7c2',
  sierrablue: '#9bb5ce',
  silver: '#f0f0f0',
  spaceblack: '#202020',
  spacegray: '#7d7e80',
  'space gray': '#7d7e80',
  'space-gray': '#7d7e80',
  white: '#f5f5f5',
  yellow: '#ffe681',
  'sky blue': '#a7c1d9',
  starlight: '#f0e5d3',
};

export const getColorValue = (color: string) =>
  COLORS[color.toLowerCase()] || color;
