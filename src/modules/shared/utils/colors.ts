const COLORS: Record<string, string> = {
  black: '#1f2020',
  blue: '#276787',
  coral: '#ee7762',
  gold: '#f5ddc5',
  graphite: '#5c5b57',
  green: '#aee1cd',
  midnight: '#171e27',
  midnightgreen: '#4e5851',
  pink: '#fae0d8',
  purple: '#d1cdda',
  red: '#ba0c2e',
  rosegold: '#e6c7c2',
  sierrablue: '#a7c1d9',
  silver: '#e2e4e1',
  skyblue: '#cad7e6',
  spaceblack: '#3c3a39',
  spacegray: '#535150',
  starlight: '#f9f3ee',
  white: '#f9f6ef',
  yellow: '#ffe681',
};

export function getColorHex(color: string) {
  return COLORS[color.replace(/\s/g, '')] || color;
}
