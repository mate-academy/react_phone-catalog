import cn from 'classnames';

import s from './ProductSpecs.module.scss';

interface ProductSpec {
  label: string;
  value: string;
}

interface ProductSpecsProps {
  specs: ProductSpec[];
  variant?: 'compact' | 'full';
}

export const ProductSpecs = ({
  specs,
  variant = 'compact',
}: ProductSpecsProps) => (
  <dl
    className={cn(s.specs, {
      [s.full]: variant === 'full',
    })}
  >
    {specs.map(({ label, value }) => (
      <div key={label} className={s.spec}>
        <dt className={s.label}>{label}</dt>
        <dd className={s.value}>{value}</dd>
      </div>
    ))}
  </dl>
);
