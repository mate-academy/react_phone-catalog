import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../types/Product';
import { Category } from '../../utils/categories';
import styles from './ShopByCategory.module.scss';
import { getCategoryProducts } from '../../utils/productsHelper';

type Props = {
  products: Product[];
};

type CategoryLink = {
  category: Category;
  title: string;
  image: string;
};

const CATEGORY_LINKS: CategoryLink[] = [
  {
    category: 'phones',
    title: 'Mobile phones',
    image: 'img/category-banners/category-phones.png',
  },
  {
    category: 'tablets',
    title: 'Tablets',
    image: 'img/category-banners/category-tablets.png',
  },
  {
    category: 'accessories',
    title: 'Accessories',
    image: 'img/category-banners/category-accessories.png',
  },
];

export const ShopByCategory: React.FC<Props> = ({ products }) => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Shop by category</h2>

      <ul className={styles.list}>
        {CATEGORY_LINKS.map(({ category, title, image }) => {
          const modelsCount = getCategoryProducts(products, category).length;

          return (
            <li key={category}>
              <Link to={`/${category}`} className={styles.link}>
                <div className={styles.imageWrapper}>
                  <img
                    src={`${import.meta.env.BASE_URL}${image}`}
                    srcSet={`${import.meta.env.BASE_URL}${image.replace('.png', '@2x.png')} 2x`}
                    alt={title}
                    className={styles.image}
                  />
                </div>

                <h3 className={styles.name}>{title}</h3>
                <p className={styles.count}>{modelsCount} models</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
