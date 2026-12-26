import { Link } from 'react-router-dom';
import styles from './ShopByCategory.module.scss';
import { Category } from '../../../shared/types/Category';
import { CategoryName } from '../../../shared/types/Product';

type Props = {
  categories: Category[];
  itemsCount: (category: CategoryName) => number;
};

export const ShopByCategory = ({ categories, itemsCount }: Props) => {
  return (
    <div className={styles.categories}>
      <h2 className={styles.categories__title}>Shop by category</h2>

      <div className={styles.categories__items}>
        {categories.map((category: Category) => (
          <div className={styles.categories__item} key={category.key}>
            <Link
              to={`/${category.key}`}
              className={`${styles.categories__link} ${styles[`categories__link--${category.key}`]}`}
            >
              <img
                className={styles.categories__image}
                src={category.img}
                alt={`Category ${category.key} image`}
              />
            </Link>

            <div className={styles.categories__content}>
              <h3 className={styles.categories__description}>
                {category.description}
              </h3>
              <p className={styles.categories__count}>
                {itemsCount(category.key)} models
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
