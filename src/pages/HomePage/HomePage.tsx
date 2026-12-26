import { Link } from 'react-router-dom';

import { MainSlider } from '../../components/MainSlider/MainSlider';
import { ProductSlider } from '../../components/ProductSlider/ProductSlider';

import { useProducts } from '../../context/ProductsContext';

export const HomePage = () => {
  const { products, loading, error } = useProducts();

  const phones = products.filter(product => product.category === 'phones');

  const tablets = products.filter(product => product.category === 'tablets');

  const accessories = products.filter(
    product => product.category === 'accessories',
  );

  const newProducts = [...phones].sort((a, b) => b.year - a.year).slice(0, 12);

  const hotProducts = [...phones]
    .filter(product => product.oldPrice !== undefined)
    .sort((a, b) => {
      const discountA = (a.oldPrice ?? a.price) - a.price;
      const discountB = (b.oldPrice ?? b.price) - b.price;

      return discountB - discountA;
    })
    .slice(0, 12);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="home">
      <h1>Welcome to Nice Gadgets store!</h1>

      <MainSlider />

      <ProductSlider
        title="Brand new models"
        products={newProducts}
        className="home__new-models"
      />

      <section className="home__categories">
        <h2>Shop by category</h2>

        <div className="cart_section">
          <Link to="/phones" className="cart_section__item">
            <div className="cart_section__image">
              <img src="/img/category-phones.webp" alt="Phones" />
            </div>

            <h3 className="cart_section__title">Mobile phones</h3>

            <p className="cart_section__count">{phones.length} models</p>
          </Link>

          <Link to="/tablets" className="cart_section__item">
            <div className="cart_section__image">
              <img src="/img/category-tablets.png" alt="Tablets" />
            </div>

            <h3 className="cart_section__title">Tablets</h3>

            <p className="cart_section__count">{tablets.length} models</p>
          </Link>

          <Link to="/accessories" className="cart_section__item">
            <div className="cart_section__image">
              <img src="/img/category-accessories.png" alt="Accessories" />
            </div>

            <h3 className="cart_section__title">Accessories</h3>

            <p className="cart_section__count">{accessories.length} models</p>
          </Link>
        </div>
      </section>

      <ProductSlider
        title="Hot prices"
        products={hotProducts}
        className="home__hot-prices"
      />
    </div>
  );
};
