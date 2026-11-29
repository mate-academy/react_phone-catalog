import { Link } from 'react-router-dom';

import styles from './ShopByCategory.module.scss';

import classNames from 'classnames';

import { BASE_URL } from '../../../../constants/config';

interface Category {
  name: string;
  path: string;
  image: string;
  className: string;
  count: number;
}

interface Props {
  phonesCount: number;
  tabletsCount: number;
  accessoriesCount: number;
}

export const ShopByCategory = ({
  phonesCount,
  tabletsCount,
  accessoriesCount,
}: Props) => {
  const categories: Category[] = [
    {
      name: 'Mobile phones',
      path: '/phones',
      image: `${BASE_URL}img/category-phones.png`,
      className: styles.phones,
      count: phonesCount,
    },
    {
      name: 'Tablets',
      path: '/tablets',
      image: `${BASE_URL}img/category-tablets.png`,
      className: styles.tablets,
      count: tabletsCount,
    },
    {
      name: 'Accessories',
      path: '/accessories',
      image: `${BASE_URL}img/category-accessories.png`,
      className: styles.accessories,
      count: accessoriesCount,
    },
  ];

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Shop by category</h2>

      <div className={styles.categories}>
        {categories.map(category => (
          <article key={category.path} className={styles.category}>
            <Link
              to={category.path}
              className={classNames(styles.imageLink, category.className)}
              aria-label={`Shop ${category.name}`}
            >
              <img src={category.image} alt="" className={styles.image} />
            </Link>

            <h3 className={styles.categoryTitle}>
              <Link to={category.path} className={styles.titleLink}>
                {category.name}
              </Link>
            </h3>

            <p className={styles.count}>{category.count} models</p>
          </article>
        ))}
      </div>
    </section>
  );
};
