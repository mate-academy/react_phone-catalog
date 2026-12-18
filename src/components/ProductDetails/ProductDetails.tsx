import React, { useRef, useState } from 'react';
import classNames from 'classnames';
import { ProductDetail } from '../../types/ProductDetail';
import { Product } from '../../types/Product';
import {
  COLOR_HEX,
  DEFAULT_COLOR_HEX,
  formatCapacity,
  getVariantId,
} from '../../utils/productOptions';
import styles from './ProductDetails.module.scss';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';

const SWIPE_THRESHOLD = 50;

type Props = {
  product: ProductDetail;
  catalogProduct?: Product;
};

export const ProductDetails: React.FC<Props> = ({
  product,
  catalogProduct,
}) => {
  const {
    images,
    color,
    colorsAvailable,
    capacity,
    capacityAvailable,
    priceDiscount,
    priceRegular,
    screen,
    resolution,
    processor,
    ram,
    camera,
    zoom,
    cell,
    description,
  } = product;

  const baseUrl = import.meta.env.BASE_URL;
  const navigate = useNavigate();

  const { isInCart, addToCart } = useCart();
  const isAdded = isInCart(product.id);

  const { isFavorite, toggleFavorite } = useFavorites();
  const isFavorited = isFavorite(product.id);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const touchStartX = useRef(0);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const distance = touchStartX.current - event.changedTouches[0].clientX;

    if (distance > SWIPE_THRESHOLD) {
      setSelectedIndex(current => Math.min(current + 1, images.length - 1));
    } else if (distance < -SWIPE_THRESHOLD) {
      setSelectedIndex(current => Math.max(current - 1, 0));
    }
  };

  // Short list near the price and the full "Tech specs" list
  const mainSpecs = [
    { label: 'Screen', value: screen },
    { label: 'Resolution', value: resolution },
    { label: 'Processor', value: processor },
    { label: 'RAM', value: ram },
  ];

  const techSpecs = [
    ...mainSpecs,
    { label: 'Built in memory', value: capacity },
    ...(camera ? [{ label: 'Camera', value: camera }] : []),
    ...(zoom ? [{ label: 'Zoom', value: zoom }] : []),
    { label: 'Cell', value: cell.join(', ') },
  ];

  return (
    <>
      <div className={styles.top}>
        <div className={styles.gallery}>
          <ul className={styles.thumbs}>
            {images.map((image, index) => (
              <li key={image}>
                <button
                  type="button"
                  className={classNames(styles.thumb, {
                    [styles.thumbActive]: index === selectedIndex,
                  })}
                  aria-label={`Show photo ${index + 1}`}
                  onClick={() => setSelectedIndex(index)}
                >
                  <img src={`${baseUrl}${image}`} alt="" />
                </button>
              </li>
            ))}
          </ul>

          <div
            className={styles.mainImage}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={`${baseUrl}${images[selectedIndex]}`}
              alt={product.name}
            />
          </div>
        </div>

        <div className={styles.info}>
          <div className={styles.block}>
            <p className={styles.label}>Available colors</p>

            <div className={styles.options} role="radiogroup">
              {colorsAvailable.map(item => (
                <label key={item} className={styles.option} title={item}>
                  <input
                    type="radio"
                    name="color"
                    className={styles.input}
                    checked={item === color}
                    onChange={() =>
                      navigate(
                        `/${product.category}/${getVariantId(product, { color: item })}`,
                        { state: { keepScroll: true } },
                      )
                    }
                  />
                  <span className="visually-hidden">{item}</span>
                  <span
                    className={styles.swatch}
                    style={{
                      backgroundColor: COLOR_HEX[item] ?? DEFAULT_COLOR_HEX,
                    }}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className={styles.block}>
            <p className={styles.label}>Select capacity</p>

            <div className={styles.options} role="radiogroup">
              {capacityAvailable.map(item => (
                <label key={item} className={styles.option}>
                  <input
                    type="radio"
                    name="capacity"
                    className={styles.input}
                    checked={item === capacity}
                    onChange={() =>
                      navigate(
                        `/${product.category}/${getVariantId(product, { capacity: item })}`,
                        { state: { keepScroll: true } },
                      )
                    }
                  />
                  <span className={styles.capacity}>
                    {formatCapacity(item)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.buy}>
            <p className={styles.prices}>
              <span className={styles.price}>${priceDiscount}</span>
              <span className={styles.fullPrice}>${priceRegular}</span>
            </p>

            <div className={styles.buttons}>
              <button
                type="button"
                className={classNames(styles.addButton, {
                  [styles.addButtonSelected]: isAdded,
                })}
                disabled={isAdded || !catalogProduct}
                onClick={() => catalogProduct && addToCart(catalogProduct)}
              >
                {isAdded ? 'Added to cart' : 'Add to cart'}
              </button>

              <button
                type="button"
                className={classNames(styles.favoriteButton, {
                  [styles.favoriteButtonSelected]: isFavorited,
                })}
                aria-label={
                  isFavorited ? 'Remove from favorites' : 'Add to favorites'
                }
                onClick={() => toggleFavorite(product.id)}
              >
                <i
                  className={classNames('fa-heart', {
                    'fa-solid': isFavorited,
                    'fa-regular': !isFavorited,
                  })}
                />
              </button>
            </div>

            <dl className={styles.specs}>
              {mainSpecs.map(({ label, value }) => (
                <div key={label} className={styles.specsRow}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className={styles.sections}>
        <section className={styles.about}>
          <h2 className={styles.sectionTitle}>About</h2>

          {description.map(({ title, text }) => (
            <article key={title} className={styles.article}>
              <h3 className={styles.articleTitle}>{title}</h3>

              {text.map(paragraph => (
                <p key={paragraph} className={styles.text}>
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </section>

        <section className={styles.tech}>
          <h2 className={styles.sectionTitle}>Tech specs</h2>

          <dl className={styles.techList}>
            {techSpecs.map(({ label, value }) => (
              <div key={label} className={styles.techRow}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
};
