import React from 'react';
import { ProductDetails } from '../../../shared/types';
import styles from './TechSpecs.module.scss';

type Props = {
  details: ProductDetails;
};

export const TechSpecs: React.FC<Props> = ({ details }) => {
  const specs = [
    { label: 'Screen', value: details.screen },
    { label: 'Resolution', value: details.resolution },
    { label: 'Processor', value: details.processor },
    { label: 'RAM', value: details.ram },
    { label: 'Built in memory', value: details.capacity },
    { label: 'Camera', value: details.camera },
    { label: 'Zoom', value: details.zoom },
    { label: 'Cell', value: details.cell.join(', ') },
  ].filter(spec => spec.value);

  return (
    <section className={styles.techSpecs}>
      <h2 className={styles.title}>Tech specs</h2>

      <dl className={styles.list}>
        {specs.map(spec => (
          <div key={spec.label} className={styles.spec}>
            <dt className={styles.label}>{spec.label}</dt>
            <dd className={styles.value}>{spec.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
