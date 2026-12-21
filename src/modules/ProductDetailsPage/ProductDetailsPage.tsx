import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { ProductCard } from '../../components/ProductCard';
import { Reveal } from '../../components/Reveal';
import { useCart } from '../../contexts/CartContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useCatalog } from '../../hooks/useCatalog';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  categories,
  getSuggestedProducts,
  loadProductDetails,
} from '../../services/products';
import { getColorName, getColorValue } from '../../utils/colors';
import { formatCurrency } from '../../utils/format';
import type { Product, ProductDetails } from '../../types';
import styles from './ProductDetailsPage.module.scss';

type Status = 'loading' | 'ready' | 'missing' | 'error';

const norm = (value?: string) =>
  (value ?? '').toLowerCase().replace(/[\s-]+/g, '');

const specLabels: Array<[keyof ProductDetails, string]> = [
  ['screen', 'Display'],
  ['resolution', 'Resolution'],
  ['processor', 'Chip'],
  ['ram', 'Memory'],
  ['capacity', 'Storage'],
  ['camera', 'Camera'],
  ['zoom', 'Zoom'],
  ['battery', 'Battery'],
];

export const ProductDetailsPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { products } = useCatalog();
  const [product, setProduct] = useState<ProductDetails | null>(null);
  const namespaceRef = useRef('');
  const [status, setStatus] = useState<Status>('loading');
  const [currentImage, setCurrentImage] = useState('');
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    if (!productId) {
      return undefined;
    }

    let cancelled = false;

    setStatus('loading');
    loadProductDetails(productId)
      .then(details => {
        if (cancelled) {
          return;
        }

        if (!details) {
          setStatus('missing');

          return;
        }

        if (namespaceRef.current !== details.namespaceId) {
          window.scrollTo({ top: 0, behavior: 'instant' });
        }

        namespaceRef.current = details.namespaceId;
        setProduct(details);
        setCurrentImage(details.images[0] ?? details.image);
        setStatus('ready');
      })
      .catch(() => !cancelled && setStatus('error'));

    return () => {
      cancelled = true;
    };
  }, [productId]);

  useDocumentTitle(product?.name);

  const suggested = useMemo(
    () => (product ? getSuggestedProducts(products, product) : []),
    [products, product],
  );

  // Switching colour/capacity keeps the current page on screen while the
  // next variant loads; the skeleton is only for a genuinely new product.
  const isSameModel =
    !!product && !!productId && productId.startsWith(`${product.namespaceId}-`);

  if (status === 'loading' && !isSameModel) {
    return (
      <div
        className={`container page ${styles.page}`}
        role="status"
        aria-label="Loading"
      >
        <div className={styles.details} aria-hidden="true">
          <div className={`${styles.stage} ${styles.skeleton}`} />
          <div className={styles.buy}>
            <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
            <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
            <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
            <div className={`${styles.skeleton} ${styles.skeletonButton}`} />
          </div>
        </div>
        <div className={styles.skeletonTail} />
      </div>
    );
  }

  if (status === 'error' || status === 'missing' || !product) {
    return (
      <div className="container page">
        <div className="empty-state">
          <h2>
            {status === 'error'
              ? 'Something went wrong'
              : 'Product was not found'}
          </h2>
          <p>
            {status === 'error'
              ? 'We could not load this product.'
              : 'It may have been moved or no longer exists.'}
          </p>
          <Link to="/" className="btn btn-primary">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  const id = product.itemId;
  const inCart = isInCart(id);
  const favorite = isFavorite(id);
  const category = categories.find(item => item.category === product.category);
  const hasDiscount = product.fullPrice > product.price;
  const sameModel = products.filter(
    item => item.namespaceId === product.namespaceId,
  );

  const pickVariant = (
    capacity?: string,
    color?: string,
  ): Product | undefined =>
    sameModel.find(
      item =>
        (!capacity || item.capacity === capacity) &&
        (!color || norm(item.color) === norm(color)),
    ) ??
    sameModel.find(item => color && norm(item.color) === norm(color)) ??
    sameModel.find(item => capacity && item.capacity === capacity);

  const selectVariant = (variant?: Product) => {
    if (variant && variant.itemId !== id) {
      navigate(`/product/${variant.itemId}`, { replace: true });
    }
  };

  const toCartProduct: Product = { ...product };

  return (
    <div className={`container page ${styles.page}`}>
      <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
        <Link to="/" aria-label="Home">
          <Icon name="home" size={16} />
        </Link>
        <Icon name="chevron-right" size={12} />
        {category && <Link to={category.path}>{category.label}</Link>}
        <Icon name="chevron-right" size={12} />
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className={styles.details}>
        <div className={styles.gallery}>
          <div
            className={styles.stage}
            onMouseMove={event => {
              const rect = event.currentTarget.getBoundingClientRect();

              setZoom({
                x: ((event.clientX - rect.left) / rect.width) * 100,
                y: ((event.clientY - rect.top) / rect.height) * 100,
              });
            }}
            onMouseLeave={() => setZoom(null)}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={currentImage}
                src={currentImage}
                alt={product.name}
                width={640}
                height={640}
                className={styles.mainImage}
                style={{
                  transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : 'center',
                  scale: zoom ? 1.7 : 1,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              />
            </AnimatePresence>
          </div>
          {product.images.length > 1 && (
            <ul className={styles.thumbs}>
              {product.images.map((image, index) => (
                <li key={image}>
                  <button
                    type="button"
                    className={image === currentImage ? styles.thumbActive : ''}
                    onClick={() => setCurrentImage(image)}
                    aria-label={`Show photo ${index + 1}`}
                    aria-pressed={image === currentImage}
                  >
                    <img
                      src={image}
                      alt=""
                      width={72}
                      height={72}
                      loading="lazy"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.buy}>
          {product.year >= 2025 && <p className={styles.badge}>New</p>}
          <h1>{product.name}</h1>

          {product.colorsAvailable.length > 1 && (
            <fieldset className={styles.fieldset}>
              <legend>
                Colour — <span>{getColorName(product.color ?? '')}</span>
              </legend>
              <div className={styles.swatches}>
                {product.colorsAvailable.map(color => {
                  const active = norm(color) === norm(product.color);

                  return (
                    <button
                      key={color}
                      type="button"
                      className={`${styles.swatch} ${active ? styles.swatchActive : ''}`}
                      onClick={() =>
                        selectVariant(pickVariant(product.capacity, color))
                      }
                      aria-label={getColorName(color)}
                      aria-pressed={active}
                      title={getColorName(color)}
                    >
                      <span style={{ backgroundColor: getColorValue(color) }} />
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {product.capacityAvailable.length > 1 && (
            <fieldset className={styles.fieldset}>
              <legend>Storage</legend>
              <div className={styles.capacities}>
                {product.capacityAvailable.map(capacity => {
                  const active = capacity === product.capacity;
                  const variant = pickVariant(capacity, product.color);

                  return (
                    <button
                      key={capacity}
                      type="button"
                      className={`${styles.capacity} ${active ? styles.capacityActive : ''}`}
                      onClick={() => selectVariant(variant)}
                      aria-pressed={active}
                    >
                      <strong>{capacity}</strong>
                      {variant && <span>{formatCurrency(variant.price)}</span>}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className={styles.priceRow}>
            <motion.strong
              key={product.price}
              className={styles.price}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {formatCurrency(product.price)}
            </motion.strong>
            {hasDiscount && (
              <s className={styles.oldPrice}>
                {formatCurrency(product.fullPrice)}
              </s>
            )}
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={`btn ${inCart ? styles.inCart : 'btn-primary'}`}
              onClick={() =>
                inCart ? removeFromCart(id) : addToCart(toCartProduct)
              }
            >
              {inCart ? (
                <>
                  <Icon name="check" size={18} /> In your bag
                </>
              ) : (
                'Add to bag'
              )}
            </button>
            <button
              type="button"
              className={`${styles.favorite} ${favorite ? styles.favoriteActive : ''}`}
              onClick={() => toggleFavorite(id)}
              aria-pressed={favorite}
              aria-label={
                favorite ? 'Remove from favorites' : 'Add to favorites'
              }
            >
              <Icon name={favorite ? 'heart-fill' : 'heart'} size={22} />
            </button>
          </div>

          <ul className={styles.assurances}>
            <li>
              <Icon name="truck" size={20} /> Free delivery on orders over $500
            </li>
            <li>
              <Icon name="refresh" size={20} /> 14-day free returns
            </li>
            <li>
              <Icon name="shield" size={20} /> 2-year warranty
            </li>
          </ul>
        </div>
      </section>

      <div className={styles.info}>
        {product.description.length > 0 && (
          <Reveal className={styles.about}>
            <h2>About</h2>
            {product.description.map(block => (
              <div key={block.title} className={styles.block}>
                <h3>{block.title}</h3>
                {block.text.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </Reveal>
        )}

        <Reveal className={styles.specs}>
          <h2>Tech specs</h2>
          <dl>
            {specLabels
              .filter(([key]) => product[key] && product[key] !== '-')
              .map(([key, label]) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{String(product[key])}</dd>
                </div>
              ))}
            {product.cell && product.cell.length > 0 && (
              <div>
                <dt>Connectivity</dt>
                <dd>{product.cell.join(', ')}</dd>
              </div>
            )}
          </dl>
        </Reveal>
      </div>

      {suggested.length > 0 && (
        <section className={styles.suggested}>
          <h2>You may also like</h2>
          <div className={styles.suggestedList}>
            {suggested.map(item => (
              <ProductCard key={item.itemId} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
