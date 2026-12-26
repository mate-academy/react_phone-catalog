import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';
import { useCart } from '../../context/CartContext';
import { useFavourites } from '../../context/FavouritesContext';

import './ProductDetailsPage.scss';

type Details = {
  id: string;
  namespaceId: string;
  name: string;
  images: string[];
  color: string;
  colorsAvailable: string[];
  capacity: string;
  capacityAvailable: string[];
  description: {
    title: string;
    text: string[];
  }[];
  resolution: string;
  processor: string;
  camera?: string;
  zoom?: string;
  cell?: string[];
};

const colorPalette: Record<string, string> = {
  black: '#1d1d1f',
  white: '#f5f5f5',
  silver: '#e3e4e5',
  gold: '#f5d6bd',
  green: '#576d64',
  midnightgreen: '#4e6058',
  yellow: '#f5e488',
  purple: '#b8a5d6',
  red: '#d93645',
  blue: '#a5bfda',
  pink: '#f3d2d7',
  midnight: '#343b4b',
  starlight: '#f8f2e5',
  spacegray: '#535150',
  spaceblack: '#353535',
  graphite: '#555454',
  deepblue: '#384968',
  rosegold: '#edc9bd',
};

const getColorHex = (color: string) => {
  const key = color.toLowerCase().replace(/[\s-]/g, '');

  return colorPalette[key] ?? color;
};

export const ProductDetailsPage = () => {
  const { category, productId } = useParams();
  const navigate = useNavigate();

  const { products, loading } = useProducts();
  const { products: cartProducts, addToCart } = useCart();
  const { favourites, toggleFavourite } = useFavourites();

  const [details, setDetails] = useState<Details | null>(null);
  const [variants, setVariants] = useState<Details[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [detailsLoading, setDetailsLoading] = useState(true);
  const [detailsError, setDetailsError] = useState(false);

  const product = products.find(
    item => item.id === productId && item.category === category,
  );

  useEffect(() => {
    setDetails(null);
    setVariants([]);
    setDetailsError(false);
    setDetailsLoading(true);
    setSelectedImage(0);

    window.scrollTo(0, 0);

    if (
      category !== 'phones' &&
      category !== 'tablets' &&
      category !== 'accessories'
    ) {
      setDetailsError(true);
      setDetailsLoading(false);

      return;
    }

    let cancelled = false;

    fetch(`/api/${category}.json`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load product details');
        }

        return response.json();
      })
      .then((items: Details[]) => {
        if (cancelled) {
          return;
        }

        const found = items.find(item => item.id === productId);

        if (!found) {
          setDetailsError(true);

          return;
        }

        setDetails(found);

        setVariants(
          items.filter(item => item.namespaceId === found.namespaceId),
        );
      })
      .catch(() => {
        if (!cancelled) {
          setDetailsError(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setDetailsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [category, productId]);

  const currentDetails = details?.id === productId ? details : null;

  const hasVariant = (color: string, capacity: string) =>
    variants.some(item => item.color === color && item.capacity === capacity);

  const selectVariant = (color: string, capacity: string) => {
    if (!currentDetails || !category) {
      return;
    }

    const variant = variants.find(
      item =>
        item.namespaceId === currentDetails.namespaceId &&
        item.color === color &&
        item.capacity === capacity,
    );

    if (variant && variant.id !== productId) {
      navigate(`/${category}/${variant.id}`);
    }
  };

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (!product) {
    return (
      <div className="product-details">
        <h1>Product not found</h1>
        <Link to="/">Back to home</Link>
      </div>
    );
  }

  const images = (
    currentDetails?.images?.length ? currentDetails.images : [product.image]
  ).map(image => (image.startsWith('/') ? image : `/${image}`));

  const mainImage = images[selectedImage] ?? images[0];

  const isInCart = cartProducts.some(item => item.id === product.id);

  const isFavourite = favourites.includes(product.id);

  return (
    <section className="product-details">
      <nav className="product-details__breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to={`/${product.category}`}>{product.category}</Link>
        <span>›</span>
        <span>{product.name}</span>
      </nav>

      <Link className="product-details__back" to={`/${product.category}`}>
        ‹ Back
      </Link>

      <h1 className="product-details__title">{product.name}</h1>

      <div className="product-details__content">
        {/* GALLERY */}

        <div className="product-details__gallery">
          <div className="product-details__thumbnails">
            {images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                className={
                  selectedImage === index
                    ? 'product-details__thumbnail product-details__thumbnail--active'
                    : 'product-details__thumbnail'
                }
                type="button"
                aria-label={`View image ${index + 1}`}
                aria-pressed={selectedImage === index}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt="" />
              </button>
            ))}
          </div>

          <div className="product-details__main-image">
            <img src={mainImage} alt={product.name} />
          </div>
        </div>

        {/* PRODUCT INFO */}

        <div className="product-details__info">
          <div className="product-details__product-id">ID: {product.id}</div>

          {/* COLORS */}

          {currentDetails && (
            <div className="product-details__color-block">
              <p className="product-details__label">Available colors</p>

              <div className="product-details__colors">
                {currentDetails.colorsAvailable.map(color => {
                  const active = color === currentDetails.color;
                  const available = hasVariant(color, currentDetails.capacity);

                  return (
                    <label
                      key={color}
                      title={color}
                      className={
                        active
                          ? 'product-details__color-option product-details__color-option--active'
                          : 'product-details__color-option'
                      }
                    >
                      <input
                        type="radio"
                        name="product-color"
                        value={color}
                        checked={active}
                        disabled={!available}
                        aria-label={`${color} color`}
                        onChange={() =>
                          selectVariant(color, currentDetails.capacity)
                        }
                      />

                      <span
                        style={{
                          backgroundColor: getColorHex(color),
                        }}
                      />
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* CAPACITY */}

          <div className="product-details__capacity-block">
            <p className="product-details__label">Select capacity</p>

            {currentDetails ? (
              <div className="product-details__capacities">
                {currentDetails.capacityAvailable.map(capacity => {
                  const active = capacity === currentDetails.capacity;

                  const available = hasVariant(currentDetails.color, capacity);

                  return (
                    <label
                      key={capacity}
                      className={
                        active
                          ? 'product-details__capacity-option product-details__capacity-option--active'
                          : 'product-details__capacity-option'
                      }
                    >
                      <input
                        type="radio"
                        name="product-capacity"
                        value={capacity}
                        checked={active}
                        disabled={!available}
                        onChange={() =>
                          selectVariant(currentDetails.color, capacity)
                        }
                      />

                      {capacity}
                    </label>
                  );
                })}
              </div>
            ) : (
              <span className="product-details__capacity">
                {product.capacity}
              </span>
            )}
          </div>

          {/* PRICE */}

          <div className="product-details__prices">
            <span className="product-details__price">${product.price}</span>

            {product.oldPrice && (
              <del className="product-details__old-price">
                ${product.oldPrice}
              </del>
            )}
          </div>

          {/* ACTIONS */}

          <div className="product-details__actions">
            <button
              className={
                isInCart
                  ? 'product-details__add product-details__add--active'
                  : 'product-details__add'
              }
              type="button"
              disabled={isInCart}
              onClick={() => addToCart(product)}
            >
              {isInCart ? 'Added to cart' : 'Add to cart'}
            </button>

            <button
              className={
                isFavourite
                  ? 'product-details__favorite product-details__favorite--active'
                  : 'product-details__favorite'
              }
              type="button"
              aria-label={
                isFavourite ? 'Remove from favourites' : 'Add to favourites'
              }
              aria-pressed={isFavourite}
              onClick={() => toggleFavourite(product.id)}
            >
              {isFavourite ? '♥' : '♡'}
            </button>
          </div>

          <ul className="product-details__short-specs">
            <li>
              <span>Screen</span>
              <span>{product.screen}</span>
            </li>

            {currentDetails && (
              <>
                <li>
                  <span>Resolution</span>
                  <span>{currentDetails.resolution}</span>
                </li>

                <li>
                  <span>Processor</span>
                  <span>{currentDetails.processor}</span>
                </li>
              </>
            )}

            <li>
              <span>RAM</span>
              <span>{product.ram}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ABOUT & TECH SPECS */}

      <div className="product-details__bottom">
        <div className="product-details__about">
          <h2>About</h2>

          {detailsLoading && <p>Loading details...</p>}

          {detailsError && <p>Additional details unavailable.</p>}

          {currentDetails?.description.map(section => (
            <div className="product-details__description" key={section.title}>
              <h3>{section.title}</h3>

              {section.text.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="product-details__tech-specs">
          <h2>Tech specs</h2>

          <ul>
            <li>
              <span>Screen</span>
              <span>{product.screen}</span>
            </li>

            {currentDetails && (
              <>
                <li>
                  <span>Resolution</span>
                  <span>{currentDetails.resolution}</span>
                </li>

                <li>
                  <span>Processor</span>
                  <span>{currentDetails.processor}</span>
                </li>
              </>
            )}

            <li>
              <span>RAM</span>
              <span>{product.ram}</span>
            </li>

            <li>
              <span>Built in memory</span>
              <span>{currentDetails?.capacity ?? product.capacity}</span>
            </li>

            {currentDetails?.camera && (
              <li>
                <span>Camera</span>
                <span>{currentDetails.camera}</span>
              </li>
            )}

            {currentDetails?.zoom && (
              <li>
                <span>Zoom</span>
                <span>{currentDetails.zoom}</span>
              </li>
            )}

            {currentDetails?.cell && (
              <li>
                <span>Cell</span>
                <span>{currentDetails.cell.join(', ')}</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </section>
  );
};
