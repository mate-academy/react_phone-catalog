import type { ProductDetails } from '../../../../types/types';
import styles from './ProductDescription.module.scss';

type Props = {
  product: ProductDetails;
};

export function ProductDescription({ product }: Props) {
  const specs = [
    ['Screen', product.screen],
    ['Resolution', product.resolution],
    ['Processor', product.processor],
    ['RAM', product.ram],
    ['Built in memory', product.capacity],
    ['Camera', product.camera],
    ['Zoom', product.zoom],
    ['Cell', product.cell.join(', ')],
  ].filter(([, value]) => value);

  return (
    <div className={styles['product-description']}>
      <section>
        <h2 className={styles['product-description__title']}>About</h2>
        {product.description.map(({ title, text }) => (
          <article
            className={styles['product-description__article']}
            key={title}
          >
            <h3 className={styles['product-description__subtitle']}>{title}</h3>
            {text.map(paragraph => (
              <p
                className={styles['product-description__text']}
                key={paragraph}
              >
                {paragraph}
              </p>
            ))}
          </article>
        ))}
      </section>

      <section>
        <h2 className={styles['product-description__title']}>Tech specs</h2>
        <dl className={styles['product-description__specs']}>
          {specs.map(([name, value]) => (
            <div className={styles['product-description__spec']} key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
