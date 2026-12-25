import { Link } from 'react-router-dom';
import type { Product } from '../../../types';
import styles from './ShopByCategory.module.scss';

type Props = {
  products: Product[];
};

const categories = [
  {
    title: 'Mobile phones',
    category: 'phones',
    image: './img/category-phones.png',
    link: '/phones',
    wrapperClass: 'category_phonesImage',
    imageClass: 'category_image_phonesImage',
  },
  {
    title: 'Tablets',
    category: 'tablets',
    image: './img/category-tablets.png',
    link: '/tablets',
    wrapperClass: 'category_tabletsImage',
    imageClass: 'category_image_tabletsImage',
  },
  {
    title: 'Accessories',
    category: 'accessories',
    image: './img/category-accessories.png',
    link: '/accessories',
    wrapperClass: 'category_accessoriesImage',
    imageClass: 'category_image_accessoriesImage',
  },
];

export const ShopByCategory = ({ products }: Props) => {
  return (
    <section className={styles.categories}>
      <h2 className={styles.categories_title}>Shop by category</h2>

      <div className={styles.categories_list}>
        {categories.map(category => (
          <Link
            key={category.title}
            to={category.link}
            className={styles.category}
          >
            <div
              className={`${styles.category_wrapper} ${styles[category.wrapperClass]}`}
            >
              <img
                className={`${styles.category_image} ${styles[category.imageClass]}`}
                src={category.image}
                alt={category.title}
              />
            </div>

            <h3 className={styles.category_title}>{category.title}</h3>

            <p className={styles.category_amount}>
              {
                products.filter(
                  product => product.category === category.category,
                ).length
              }{' '}
              models
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};
