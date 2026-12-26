import { useEffect, useState } from 'react';
import classNames from 'classnames';

import styles from './ProductDetailsPage.module.scss';
import favouritesIcon from '../../../shared/images/icons/favourites.svg';
// eslint-disable-next-line max-len
import favouritesFilledIcon from '../../../shared/images/icons/favourites-filled.svg';
import {
  getProductDetails,
  getSuggestedProducts,
} from '../../../shared/api/products';
import { ErrorMessage } from '../../../shared/components/ErrorMessage';
import { Loader } from '../../../shared/components/Loader';
import {
  getProductColor,
  normalizeColor,
} from '../../../shared/constants/productColors';
import { useFavorites } from '../../../shared/context/FavoritesProvider';
import { useCart } from '../../../shared/context/CartProvider';
import { useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../../../shared/components/Breadcrumbs';
import { BackButton } from '../../../shared/components/BackButton';
import { Product } from '../../../shared/types/Product';
import { ProductsSlider } from '../../../shared/components/ProductsSlider';
import { PageNotFound } from '../../../shared/components/PageNotFound';

type ProductData = Awaited<ReturnType<typeof getProductDetails>>;

export const ProductDetailsPage = ({ productId }: { productId: string }) => {
  const [data, setData] = useState<ProductData>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const { favorites, toggleFavorite } = useFavorites();
  const { cartItems, addToCart } = useCart();
  const navigate = useNavigate();
  const [suggested, setSuggested] = useState<Product[]>([]);

  const reload = () => setRetryCount(prev => prev + 1);

  useEffect(() => {
    let ignore = false;

    setIsLoading(true);
    setHasError(false);
    setSelectedImage(0);

    getProductDetails(productId)
      .then(result => {
        if (!ignore) {
          setData(result);
        }
      })
      .catch(() => {
        if (!ignore) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [productId, retryCount]);

  useEffect(() => {
    let ignore = false;

    getSuggestedProducts(productId)
      .then(result => {
        if (!ignore) {
          setSuggested(result);
        }
      })
      .catch(() => {
        if (!ignore) {
          setSuggested([]);
        }
      });

    return () => {
      ignore = true;
    };
  }, [productId]);

  if (isLoading) {
    return <Loader />;
  }

  if (hasError) {
    return <ErrorMessage onReload={reload} />;
  }

  if (!data || !data.details) {
    return (
      <PageNotFound
        image={'img/product-not-found.png'}
        text="Product was not found"
      />
    );
  }

  const { product, details, variants } = data;
  const isFavorite = favorites.includes(product.itemId);
  const isInCart = cartItems.some(item => item.id === product.itemId);
  const techSpecs = [
    { name: 'Screen', value: details.screen },
    { name: 'Resolution', value: details.resolution },
    { name: 'Processor', value: details.processor },
    { name: 'RAM', value: details.ram },
    { name: 'Built in memory', value: details.capacity },
    { name: 'Camera', value: details.camera },
    { name: 'Zoom', value: details.zoom },
    { name: 'Cell', value: details.cell.join(', ') },
  ].filter(spec => spec.value);

  const shortSpecs = techSpecs.slice(0, 4);
  const changeVariant = (color: string, capacity: string) => {
    const variant = variants.find(
      item =>
        normalizeColor(item.color) === normalizeColor(color) &&
        item.capacity === capacity,
    );

    if (variant) {
      navigate(`/product/${variant.id}`, { replace: true });
    }
  };

  return (
    <div className={styles.details}>
      <h1 className={styles.details__pageName}>{product.name} details</h1>
      <div className={styles.details__location}>
        <Breadcrumbs category={product.category} title={details.name} />
        <BackButton />
      </div>

      <div className={styles.details__content}>
        <h2 className={styles.details__title}>{product.name}</h2>

        <div className={styles.details__general}>
          <div className={styles.details__gallery}>
            {details.images.map((image: string, index: number) => (
              <button
                type="button"
                key={image}
                onClick={() => setSelectedImage(index)}
              >
                <img
                  className={classNames(styles.details__image, {
                    [styles['details__image--selected']]:
                      selectedImage === index,
                  })}
                  src={image}
                  alt={product.name}
                />
              </button>
            ))}
          </div>

          <img
            className={styles.details__selectedImage}
            src={details.images[selectedImage]}
            alt={product.name}
          />

          <div className={styles.details__controls}>
            <div
              className={classNames(
                styles.details__colors,
                styles.details__option,
              )}
            >
              <p className={styles.details__optionTitle}>Available colors</p>
              <div className={styles.details__optionItems}>
                {details.colorsAvailable.map(color => (
                  <label className={styles.details__optionLabel} key={color}>
                    <input
                      className={styles.details__optionInput}
                      type="radio"
                      name="color"
                      value={color}
                      checked={
                        normalizeColor(details.color) === normalizeColor(color)
                      }
                      onChange={() => {
                        changeVariant(color, details.capacity);
                      }}
                      aria-label={color}
                    />
                    <span
                      className={styles.details__color}
                      style={{ backgroundColor: getProductColor(color) }}
                    />
                  </label>
                ))}
              </div>
            </div>
            <div
              className={classNames(
                styles.details__capacities,
                styles.details__option,
              )}
            >
              <p className={styles.details__optionTitle}>Select capacity</p>
              <div className={styles.details__optionItems}>
                {details.capacityAvailable.map(capacity => (
                  <label className={styles.details__optionLabel} key={capacity}>
                    <input
                      className={styles.details__optionInput}
                      type="radio"
                      name="capacity"
                      value={capacity}
                      checked={capacity === details.capacity}
                      onChange={() => {
                        changeVariant(details.color, capacity);
                      }}
                    />
                    <span className={styles.details__capacity}>{capacity}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.details__prices}>
              <h2 className={styles.details__price}>${product.price}</h2>
              <h2 className={styles.details__fullPrice}>
                ${product.fullPrice}
              </h2>
            </div>

            <div className={styles.details__buttons}>
              <button
                className={classNames(
                  styles.details__button,
                  isInCart
                    ? styles['details__button--cartAdded']
                    : styles['details__button--cart'],
                )}
                type="button"
                onClick={() => addToCart(product)}
              >
                {isInCart ? 'Added to cart' : 'Add to cart'}
              </button>
              <button
                className={classNames(
                  styles.details__button,
                  styles['details__button--favorite'],
                )}
                type="button"
                onClick={() => toggleFavorite(product.itemId)}
                aria-label={
                  isFavorite ? 'Remove from favorites' : 'Add to favorites'
                }
              >
                <img
                  className={styles['details__button-icon']}
                  src={isFavorite ? favouritesFilledIcon : favouritesIcon}
                  alt=""
                />
              </button>
            </div>

            <dl className={styles.details__specs}>
              {shortSpecs.map(({ name, value }) => (
                <div key={name} className={styles.details__spec}>
                  <dt className={styles['details__spec-name']}>{name}</dt>
                  <dd className={styles['details__spec-value']}>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className={styles.details__id}>ID: {product.id}</p>
        </div>

        <div className={styles.details__about}>
          <h3 className={styles.details__aboutTitle}>About</h3>
          {details.description.map(d => (
            <div className={styles.details__descItem} key={d.title}>
              <h4 className={styles.details__descItemTitle}>{d.title}</h4>
              {d.text.map(t => (
                <p className={styles.details__descItemText} key={t}>
                  {t}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.details__techSpecs}>
          <h3 className={styles.details__techSpecsTitle}>Tech specs</h3>
          <dl className={styles.details__specs}>
            {techSpecs.map(({ name, value }) => (
              <div key={name} className={styles.details__spec}>
                <dt className={styles['details__spec-name']}>{name}</dt>
                <dd className={styles['details__spec-value']}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {suggested.length > 0 && (
        <div className={styles.details__slider}>
          <ProductsSlider
            title="You may also like"
            products={suggested}
            showDiscount={true}
          />
        </div>
      )}
    </div>
  );
};
