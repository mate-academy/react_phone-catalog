import './ShopByCategory.scss';
import phones from '../../../../../public/api/phones.json';
import tablets from '../../../../../public/api/tablets.json';
import accessories from '../../../../../public/api/accessories.json';

const CATEGORIES = [
  {
    id: 'phones',
    title: 'Mobile phones',
    href: '/phones',
    image: '/img/category-phones.webp',
    bgColor: '#6d6474',
    modelsCount: phones.length,
  },
  {
    id: 'tablets',
    title: 'Tablets',
    href: '/tablets',
    image: '/img/category-tablets.png',
    bgColor: '#8d8d92',
    modelsCount: tablets.length,
  },
  {
    id: 'accessories',
    title: 'Accessories',
    href: '/accessories',
    image: '/img/category-accessories.png',
    bgColor: '#973d5f',
    modelsCount: accessories.length,
  },
];

export function ShopByCategory() {
  return (
    <section
      className="shop-by-category"
      aria-labelledby="shop-by-category-title"
    >
      <div className="container">
        <h2 id="shop-by-category-title" className="shop-by-category__title">
          Shop by category
        </h2>

        <div className="shop-by-category__grid">
          {CATEGORIES.map(
            ({ id, title, modelsCount, href, image, bgColor }) => (
              <a key={id} href={href} className="shop-by-category__card">
                <div
                  className="shop-by-category__image-wrapper"
                  style={{ backgroundColor: bgColor }}
                >
                  <img
                    src={image}
                    alt=""
                    className={`shop-by-category__image shop-by-category__image--${id}`}
                  />
                </div>

                <h3 className="shop-by-category__card-title">{title}</h3>
                <p className="shop-by-category__card-count">
                  {modelsCount} {modelsCount === 1 ? 'model' : 'models'}
                </p>
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
