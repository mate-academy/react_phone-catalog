import { Link } from 'react-router-dom';
import { Product } from '../../types/Product';
import { assetUrl } from '../../utils/api';
import styles from './Categories.module.scss';

const categories = [
  {
    key: 'phones',
    title: 'Phones',
    image: 'img/category-phones.png',
    color: '#6D6474',
  },
  {
    key: 'tablets',
    title: 'Tablets',
    image: 'img/category-tablets.png',
    color: '#8D8D92',
  },
  {
    key: 'accessories',
    title: 'Accessories',
    image: 'img/category-accessories.png',
    color: '#973D5F',
  },
];

type Props = {
  products: Product[];
};

export const Categories = ({ products }: Props) => (
  <section>
    <h2 className={styles.title}>Shop by category</h2>

    <div className={styles.grid}>
      {categories.map(category => {
        const count = products.filter(
          product => product.category === category.key,
        ).length;

        return (
          <Link
            key={category.key}
            to={`/${category.key}`}
            className={styles.card}
          >
            <div
              className={styles.image}
              style={{ backgroundColor: category.color }}
            >
              <img src={assetUrl(category.image)} alt={category.title} />
            </div>

            <h3 className={styles.name}>{category.title}</h3>
            <p className={styles.count}>{count} models</p>
          </Link>
        );
      })}
    </div>
  </section>
);
