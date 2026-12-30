import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { getAssetUrl } from '../../../../utils/getAssetUrl';
import styles from './ShopByCategory.module.scss';
import phones from '../../../../../public/api/phones.json';
import tablets from '../../../../../public/api/tablets.json';
import accessories from '../../../../../public/api/accessories.json';

const CATEGORIES = [
  {
    id: 'phones',
    title: 'Mobile phones',
    href: '/phones',
    image: getAssetUrl('img/category-phones.webp'),
    bgColor: '#6d6474',
    modelsCount: phones.length,
  },
  {
    id: 'tablets',
    title: 'Tablets',
    href: '/tablets',
    image: getAssetUrl('img/category-tablets.png'),
    bgColor: '#8d8d92',
    modelsCount: tablets.length,
  },
  {
    id: 'accessories',
    title: 'Accessories',
    href: '/accessories',
    image: getAssetUrl('img/category-accessories.png'),
    bgColor: '#973d5f',
    modelsCount: accessories.length,
  },
];

export function ShopByCategory() {
  return (
    <section
      className={styles['shop-by-category']}
      aria-labelledby="shop-by-category-title"
    >
      <div className="container">
        <h2
          id="shop-by-category-title"
          className={styles['shop-by-category__title']}
        >
          Shop by category
        </h2>

        <div className={styles['shop-by-category__grid']}>
          {CATEGORIES.map(
            ({ id, title, modelsCount, href, image, bgColor }) => (
              <Link
                key={id}
                to={href}
                className={styles['shop-by-category__card']}
              >
                <div
                  className={styles['shop-by-category__image-wrapper']}
                  style={{ backgroundColor: bgColor }}
                >
                  <img
                    src={image}
                    alt=""
                    className={classNames(
                      styles['shop-by-category__image'],
                      styles[`shop-by-category__image--${id}`],
                    )}
                  />
                </div>

                <h3 className={styles['shop-by-category__card-title']}>
                  {title}
                </h3>
                <p className={styles['shop-by-category__card-count']}>
                  {modelsCount} {modelsCount === 1 ? 'model' : 'models'}
                </p>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
