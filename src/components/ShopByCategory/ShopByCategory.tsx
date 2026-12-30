import { Link } from 'react-router-dom';
import { Product } from '../../types/Product';
import styles from './ShopByCategory.module.scss';

const categories = [
  { id: 'phones', title: 'Mobile phones' },
  { id: 'tablets', title: 'Tablets' },
  { id: 'accessories', title: 'Accessories' },
];

type Props = {
  products: Product[];
};

export const ShopByCategory = ({ products }: Props) => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Shop by category</h2>

      <div className={styles.categories}>
        {categories.map(category => {
          const count = products.filter(
            product => product.category === category.id,
          ).length;

          return (
            <Link
              key={category.id}
              to={`/${category.id}`}
              className={styles.category}
            >
              <div className={styles.imageWrapper}>
                <img
                  src={
                    `${import.meta.env.BASE_URL}img/` +
                    `home-category-${category.id}.png`
                  }
                  alt=""
                  className={styles.image}
                />
              </div>

              <h3 className={styles.name}>{category.title}</h3>

              <p className={styles.count}>
                {count} {count === 1 ? 'model' : 'models'}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
