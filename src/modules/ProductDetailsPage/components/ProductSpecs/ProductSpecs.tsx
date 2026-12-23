import { ProductSpec } from '@/types';
import styles from './ProductSpecs.module.scss';
import { Category } from '@/api/products';

interface ProductSpecsProps {
  screen: string;
  resolution: string;
  processor: string;
  ram: string;
  category: Category;
  memory: string;
  camera: string;
  zoom: string;
  cell: string[];
}

const isCaseSizeValue = (value: string): boolean => {
  const normalized = value.trim().toLowerCase();

  if (!normalized.endsWith('mm')) {
    return false;
  }

  const numericPart = normalized.slice(0, -2).trim();

  return numericPart.length > 0 && Number.isFinite(Number(numericPart));
};

export const ProductSpecs = (specs: ProductSpecsProps) => {
  const cellValue = Array.isArray(specs.cell)
    ? specs.cell.join(', ')
    : (specs.cell ?? '');

  const isCaseSize = isCaseSizeValue(specs.memory);
  const accessorySpecs: ProductSpec[] = specs.memory
    ? [{ label: isCaseSize ? 'Case size' : 'Size', value: specs.memory }]
    : [];

  const specsInfo: ProductSpec[] = [
    { label: 'Screen', value: specs.screen },
    { label: 'Resolution', value: specs.resolution },
    { label: 'Processor', value: specs.processor },
    { label: 'RAM', value: specs.ram },
    ...(specs.category !== 'accessories'
      ? [
          { label: 'Built in memory', value: specs.memory },
          { label: 'Camera', value: specs.camera },
          { label: 'Zoom', value: specs.zoom },
        ]
      : accessorySpecs),
    ...(cellValue ? [{ label: 'Cell', value: cellValue }] : []),
  ];

  return (
    <section className={styles.specs}>
      <h3 className={styles.specs__title}>Tech specs</h3>

      <dl className={styles.specs__list}>
        {specsInfo.map(({ label, value }) => (
          <div className={styles.specs__row} key={label}>
            <dt className={styles.specs__label}>{label}</dt>
            <dd className={styles.specs__value}>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
