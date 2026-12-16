import type { ProductDetails } from '@shared/types';

const SPEC_LABELS = {
  screen: 'Screen',
  resolution: 'Resolution',
  processor: 'Processor',
  ram: 'RAM',
  capacity: 'Built in memory',
  camera: 'Camera',
  zoom: 'Zoom',
  cell: 'Cell',
} as const;

export const getProductSpecs = (product: ProductDetails) => {
  return Object.entries(SPEC_LABELS).flatMap(([key, label]) => {
    const value = product[key as keyof typeof SPEC_LABELS];

    if (!value) {
      return [];
    }

    return {
      label:
        key === 'capacity' && product.category === 'accessories'
          ? 'Case size'
          : label,
      value: Array.isArray(value) ? value.join(', ') : value,
    };
  });
};
