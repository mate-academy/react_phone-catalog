import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import classNames from 'classnames';
import { Category, ProductDetails } from '../../types/Product';
import { Container } from '../../components/Container';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { BackButton } from '../../components/BackButton';
import { Loader } from '../../components/Loader';
import { StatusMessage } from '../../components/StatusMessage';
import { ProductsSlider } from '../../components/ProductsSlider';
import { HeartFilledIcon, HeartIcon } from '../../components/Icons';
import { useAsync } from '../../hooks/useAsync';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import {
  assetUrl,
  getCategoryDetails,
  getProductDetails,
  getSuggestedProducts,
} from '../../utils/api';
import { getColorValue } from '../../utils/colors';
import { formatSpec } from '../../utils/format';
import styles from './ProductDetailsPage.module.scss';

const CATEGORY_LABEL: Record<Category, string> = {
  phones: 'Phones',
  tablets: 'Tablets',
  accessories: 'Accessories',
};

const load = async (itemId: string) => {
  const result = await getProductDetails(itemId);

  if (!result) {
    return null;
  }

  const [variants, suggested] = await Promise.all([
    getCategoryDetails(result.product.category),
    getSuggestedProducts(itemId),
  ]);

  return {
    ...result,
    variants: variants.filter(
      variant => variant.namespaceId === result.details.namespaceId,
    ),
    suggested,
  };
};

const findVariant = (
  variants: ProductDetails[],
  color: string,
  capacity: string,
) =>
  variants.find(item => item.color === color && item.capacity === capacity) ||
  variants.find(item => item.color === color) ||
  variants.find(item => item.capacity === capacity);

export const ProductDetailsPage = () => {
  const { productId = '' } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useAsync(
    () => load(productId),
    [productId],
  );
  const { isInCart, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [productId]);

  if (loading) {
    return (
      <Container>
        <Loader />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <StatusMessage
          title="Something went wrong"
          actionLabel="Reload"
          onAction={reload}
        />
      </Container>
    );
  }

  if (!data) {
    return (
      <Container>
        <StatusMessage
          title="Product was not found"
          image={assetUrl('img/product-not-found.png')}
          actionLabel="Go to Home"
          actionTo="/"
        />
      </Container>
    );
  }

  const { product, details, variants, suggested } = data;
  const added = isInCart(product.id);
  const favorite = isFavorite(product.id);

  const goToVariant = (color: string, capacity: string) => {
    const variant = findVariant(variants, color, capacity);

    if (variant && variant.id !== details.id) {
      navigate(`/product/${variant.id}`, { replace: true });
    }
  };

  const techSpecs = [
    ['Screen', details.screen],
    ['Resolution', details.resolution],
    ['Processor', details.processor],
    ['RAM', formatSpec(details.ram)],
    ['Built in memory', formatSpec(details.capacity)],
    ['Camera', details.camera],
    ['Zoom', details.zoom],
    ['Cell', details.cell?.join(', ')],
  ].filter(([, value]) => value);

  const shortSpecs = techSpecs.filter(([label]) =>
    ['Screen', 'Resolution', 'Processor', 'RAM'].includes(label as string),
  );

  return (
    <Container>
      <Breadcrumbs
        items={[
          {
            label: CATEGORY_LABEL[details.category],
            to: `/${details.category}`,
          },
          { label: details.name },
        ]}
      />

      <div className={styles.back}>
        <BackButton />
      </div>

      <h1 className={styles.title}>{details.name}</h1>

      <div className={styles.main}>
        <div className={styles.gallery}>
          <ul className={styles.thumbs}>
            {details.images.map((image, index) => (
              <li key={image}>
                <button
                  type="button"
                  className={classNames(styles.thumb, {
                    [styles.thumbActive]: index === imageIndex,
                  })}
                  aria-label={`Show photo ${index + 1}`}
                  onClick={() => setImageIndex(index)}
                >
                  <img src={assetUrl(image)} alt="" />
                </button>
              </li>
            ))}
          </ul>

          <div className={styles.photo}>
            <img
              src={assetUrl(details.images[imageIndex])}
              alt={details.name}
            />
          </div>
        </div>

        <div className={styles.controls}>
          <p className={styles.id}>ID: {product.id}</p>

          <div className={styles.controlsInner}>
            <fieldset className={styles.group}>
              <legend className={styles.label}>Available colors</legend>
              <div className={styles.options}>
                {details.colorsAvailable.map(color => (
                  <label key={color} className={styles.swatch} title={color}>
                    <input
                      type="radio"
                      name="color"
                      className={styles.radio}
                      checked={color === details.color}
                      onChange={() => goToVariant(color, details.capacity)}
                    />
                    <span
                      className={styles.swatchColor}
                      style={{ backgroundColor: getColorValue(color) }}
                    />
                    <span className={styles.srOnly}>{color}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <hr className={styles.line} />

            <fieldset className={styles.group}>
              <legend className={styles.label}>Select capacity</legend>
              <div className={styles.options}>
                {details.capacityAvailable.map(capacity => (
                  <label key={capacity} className={styles.chip}>
                    <input
                      type="radio"
                      name="capacity"
                      className={styles.radio}
                      checked={capacity === details.capacity}
                      onChange={() => goToVariant(details.color, capacity)}
                    />
                    <span className={styles.chipLabel}>
                      {formatSpec(capacity)}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <hr className={styles.line} />

            <div className={styles.price}>
              <span className={styles.current}>${details.priceDiscount}</span>
              {details.priceRegular > details.priceDiscount && (
                <span className={styles.old}>${details.priceRegular}</span>
              )}
            </div>

            <div className={styles.buttons}>
              <button
                type="button"
                className={classNames(styles.cart, {
                  [styles.added]: added,
                })}
                onClick={() => addToCart(product)}
              >
                {added ? 'Added to cart' : 'Add to cart'}
              </button>

              <button
                type="button"
                className={classNames(styles.favorite, {
                  [styles.favoriteActive]: favorite,
                })}
                aria-label={
                  favorite ? 'Remove from favourites' : 'Add to favourites'
                }
                aria-pressed={favorite}
                onClick={() => toggleFavorite(product)}
              >
                {favorite ? <HeartFilledIcon /> : <HeartIcon />}
              </button>
            </div>

            <dl className={styles.short}>
              {shortSpecs.map(([label, value]) => (
                <div key={label} className={styles.shortRow}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className={styles.info}>
        <section className={styles.about}>
          <h2 className={styles.heading}>About</h2>
          <hr className={styles.headingLine} />

          {details.description.map(block => (
            <div key={block.title} className={styles.block}>
              <h3 className={styles.blockTitle}>{block.title}</h3>
              <div className={styles.text}>
                {block.text.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className={styles.specs}>
          <h2 className={styles.heading}>Tech specs</h2>
          <hr className={styles.headingLine} />

          <dl className={styles.table}>
            {techSpecs.map(([label, value]) => (
              <div key={label} className={styles.tableRow}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className={styles.suggested}>
        <ProductsSlider title="You may also like" products={suggested} />
      </div>
    </Container>
  );
};
