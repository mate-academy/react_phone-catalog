import { ProductDetail } from '../types/ProductDetail';

// CSS colours for the "Available colors" swatches (keys = colorsAvailable)
export const COLOR_HEX: Record<string, string> = {
  black: '#1f2020',
  blue: '#5e7ce2',
  coral: '#f2705f',
  gold: '#fcdbc1',
  graphite: '#5c5b57',
  green: '#aee1cd',
  midnight: '#191970',
  midnightgreen: '#5f7170',
  pink: '#fad4d8',
  purple: '#b8afe6',
  red: '#ba0c2e',
  'rose gold': '#e6c7c2',
  rosegold: '#e6c7c2',
  sierrablue: '#9bb5ce',
  silver: '#f0f0f0',
  'sky blue': '#87ceeb',
  'space gray': '#4c4c4c',
  spaceblack: '#2b2b2b',
  spacegray: '#4c4c4c',
  starlight: '#faf6f2',
  white: '#f9f9f9',
  yellow: '#fff3a0',
};

export const DEFAULT_COLOR_HEX = '#75767f';

// '64GB' -> '64 GB', '38mm' -> '38 mm'
export const formatCapacity = (value: string): string => {
  return value.replace(/^(\d+)\s*([a-zA-Z]+)$/, '$1 $2');
};

export const getVariantId = (
  product: ProductDetail,
  changes: { color?: string; capacity?: string },
): string => {
  const { namespaceId } = product;
  const color = changes.color ?? product.color;
  const capacity = changes.capacity ?? product.capacity;

  const resultColor = color.replaceAll(' ', '-');

  return `${namespaceId}-${capacity.toLowerCase()}-${resultColor}`;
};
