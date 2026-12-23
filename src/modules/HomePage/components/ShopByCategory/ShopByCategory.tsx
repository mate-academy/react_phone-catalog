import { Link } from 'react-router-dom';
import styles from './ShopByCategory.module.scss';
import { Product } from '@/types/Product';
import phonesImg from '@/images/category-phones.png';
import tabletsImg from '@/images/category-tablets.png';
import accessoriesImg from '@/images/category-accessories.png';
type Props = {
  products: Product[];
};

export const ShopByCategory = ({ products }: Props) => {
  const categories = [
    {
      id: 'phones',
      title: 'Mobile phones',
      to: '/phones',
      image: phonesImg,
      bgKey: 'shopByCategory__img-box--phones' as const,
      count: products.filter(item => item.category === 'phones').length,
    },
    {
      id: 'tablets',
      title: 'Tablets',
      to: '/tablets',
      image: tabletsImg,
      bgKey: 'shopByCategory__img-box--tablets' as const,
      count: products.filter(item => item.category === 'tablets').length,
    },
    {
      id: 'accessories',
      title: 'Accessories',
      to: '/accessories',
      image: accessoriesImg,
      bgKey: 'shopByCategory__img-box--accessories' as const,
      count: products.filter(item => item.category === 'accessories').length,
    },
  ];

  return (
    <section className={styles.shopByCategory}>
      <h2 className={styles.shopByCategory__title}>Shop by category</h2>

      <div className={styles.shopByCategory__list}>
        {categories.map(category => (
          <Link
            key={category.id}
            to={category.to}
            className={styles.shopByCategory__card}
          >
            <div
              className={`${styles['shopByCategory__img-box']} ${styles[category.bgKey] ?? ''}`}
            >
              <img
                src={category.image}
                alt={category.title}
                className={styles.shopByCategory__img}
              />
            </div>

            <h3 className={styles.shopByCategory__name}>{category.title}</h3>
            <p className={styles.shopByCategory__count}>
              {category.count} models
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};
