import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

import { useCart } from '../../hooks/useCart';
import { useFavorites } from '../../hooks/useFavorites';

import styles from './ProductDetailsPage.module.scss';

import type { Product } from '../../types/product';
import type { ProductDetails } from '../../types/productDetails';

import { Loader } from '../../components/Loader';
import { ProductsSlider } from '../../components/ProductsSlider';
import { BackButton } from '../../components/BackButton';
import { Breadcrumbs } from '../../components/Breadcrumbs';

import { getSuggestedProducts } from '../../services/products';

import { BASE_URL } from '../../constants/config';

export const ProductDetailsPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const { cartItems, addToCart } = useCart();
  const { favoriteProducts, toggleFavorite } = useFavorites();

  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [categoryProducts, setCategoryProducts] = useState<ProductDetails[]>(
    [],
  );
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
  const [catalogProduct, setCatalogProduct] = useState<Product | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      setSelectedImage(0);

      setIsLoading(true);
      setHasError(false);
      setProduct(null);
      setCatalogProduct(null);

      try {
        const productsResponse = await fetch(`${BASE_URL}api/products.json`);

        if (!productsResponse.ok) {
          throw new Error('Failed to load products');
        }

        const products: Product[] = await productsResponse.json();

        const selectedProduct = products.find(
          item => item.itemId === productId,
        );

        if (!selectedProduct) {
          return;
        }

        setCatalogProduct(selectedProduct);

        const detailsResponse = await fetch(
          `${BASE_URL}api/${selectedProduct.category}.json`,
        );

        if (!detailsResponse.ok) {
          throw new Error('Failed to load product details');
        }

        const details: ProductDetails[] = await detailsResponse.json();

        setCategoryProducts(details);

        const foundProduct = details.find(item => item.id === productId);

        setProduct(foundProduct ?? null);
      } catch {
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [productId]);

  useEffect(() => {
    const loadSuggestedProducts = async () => {
      try {
        const products = await getSuggestedProducts();

        setSuggestedProducts(products);
      } catch {
        setSuggestedProducts([]);
      }
    };

    loadSuggestedProducts();
  }, [productId]);

  const findVariant = (color: string, capacity: string) => {
    if (!product) {
      return;
    }

    return categoryProducts.find(
      item =>
        item.namespaceId === product.namespaceId &&
        item.color === color &&
        item.capacity === capacity,
    );
  };

  const handleColorChange = (color: string) => {
    if (!product) {
      return;
    }

    const variant = findVariant(color, product.capacity);

    if (variant) {
      navigate(`/product/${variant.id}`);
    }
  };

  const handleCapacityChange = (capacity: string) => {
    if (!product) {
      return;
    }

    const variant = findVariant(product.color, capacity);

    if (variant) {
      navigate(`/product/${variant.id}`);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (hasError) {
    return <p role="alert">Something went wrong</p>;
  }

  if (!product || !catalogProduct) {
    return (
      <section className={styles.productNotFound}>
        <h1 className={styles.notFoundTitle}>Product was not found</h1>

        <img
          src={`${BASE_URL}img/product-not-found.png`}
          alt=""
          className={styles.notFoundImage}
        />

        <Link to="/" className={styles.homeLink}>
          Back to Home
        </Link>
      </section>
    );
  }

  const isInCart = cartItems.some(item => item.id === catalogProduct.itemId);

  const isFavorite = favoriteProducts.some(
    item => item.itemId === catalogProduct.itemId,
  );

  const categoryName =
    product.category.charAt(0).toUpperCase() + product.category.slice(1);

  return (
    <section className={styles.productDetails}>
      <div className={styles.container}>
        <Breadcrumbs
          items={[
            { label: categoryName, path: `/${product.category}` },
            { label: product.name },
          ]}
        />
        <div className={styles.back}>
          <BackButton />
        </div>

        <h1 className={styles.title}>{product.name}</h1>

        <div className={styles.productContent}>
          <div className={styles.gallery}>
            <div className={styles.thumbnails}>
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  className={`${styles.thumbnail} ${
                    selectedImage === index ? styles.selectedThumbnail : ''
                  }`}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                >
                  <img src={`${BASE_URL}${image}`} alt="" />
                </button>
              ))}
            </div>
            <img
              src={`${BASE_URL}${product.images[selectedImage]}`}
              alt={product.name}
              className={styles.mainImage}
            />
          </div>

          <div className={styles.productInfo}>
            <fieldset className={styles.colors}>
              <legend>Available colors</legend>

              <div className={styles.colorOptions}>
                {product.colorsAvailable.map(color => (
                  <label
                    key={color}
                    className={styles.colorLabel}
                    title={color}
                  >
                    <input
                      type="radio"
                      name="product-color"
                      value={color}
                      checked={product.color === color}
                      onChange={() => handleColorChange(color)}
                      className={styles.colorInput}
                      aria-label={color}
                    />

                    <span
                      className={styles.colorCircle}
                      style={{ backgroundColor: color }}
                    />
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={styles.capacities}>
              <legend>Select capacity</legend>

              <div className={styles.capacityOptions}>
                {product.capacityAvailable.map(capacity => (
                  <label key={capacity} className={styles.capacityLabel}>
                    <input
                      type="radio"
                      name="product-capacity"
                      value={capacity}
                      checked={product.capacity === capacity}
                      onChange={() => handleCapacityChange(capacity)}
                      className={styles.capacityInput}
                    />

                    <span>{capacity}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={styles.prices}>
              <span className={styles.discountPrice}>
                ${product.priceDiscount}
              </span>

              <span className={styles.regularPrice}>
                ${product.priceRegular}
              </span>
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.addToCartButton}
                onClick={() => addToCart(catalogProduct)}
                disabled={isInCart}
              >
                {isInCart ? 'Added to cart' : 'Add to cart'}
              </button>

              <button
                type="button"
                className={styles.favoriteButton}
                aria-label="Add to favorites"
                aria-pressed={isFavorite}
                onClick={() => toggleFavorite(catalogProduct)}
              >
                <img
                  src={
                    isFavorite
                      ? `${BASE_URL}img/icons/favourites-filled.svg`
                      : `${BASE_URL}img/icons/favourites.svg`
                  }
                  alt=""
                />
              </button>
            </div>

            <dl className={styles.shortSpecs}>
              <div className={styles.specRow}>
                <dt>Screen</dt>
                <dd>{product.screen}</dd>
              </div>

              <div className={styles.specRow}>
                <dt>Resolution</dt>
                <dd>{product.resolution}</dd>
              </div>

              <div className={styles.specRow}>
                <dt>Processor</dt>
                <dd>{product.processor}</dd>
              </div>

              <div className={styles.specRow}>
                <dt>RAM</dt>
                <dd>{product.ram}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className={styles.additionalDetails}>
          <section className={styles.about}>
            <h2 className={styles.sectionTitle}>About</h2>

            {product.description.map(description => (
              <div key={description.title} className={styles.descriptionBlock}>
                <h3>{description.title}</h3>

                {description.text.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </section>

          <section className={styles.techSpecs}>
            <h2 className={styles.sectionTitle}>Tech specs</h2>

            <dl className={styles.techSpecsList}>
              <div className={styles.techSpecRow}>
                <dt>Screen</dt>
                <dd>{product.screen}</dd>
              </div>

              <div className={styles.techSpecRow}>
                <dt>Resolution</dt>
                <dd>{product.resolution}</dd>
              </div>

              <div className={styles.techSpecRow}>
                <dt>Processor</dt>
                <dd>{product.processor}</dd>
              </div>

              <div className={styles.techSpecRow}>
                <dt>RAM</dt>
                <dd>{product.ram}</dd>
              </div>

              <div className={styles.techSpecRow}>
                <dt>Built in memory</dt>
                <dd>{product.capacity}</dd>
              </div>

              <div className={styles.techSpecRow}>
                <dt>Camera</dt>
                <dd>{product.camera}</dd>
              </div>

              <div className={styles.techSpecRow}>
                <dt>Zoom</dt>
                <dd>{product.zoom}</dd>
              </div>

              <div className={styles.techSpecRow}>
                <dt>Cell</dt>
                <dd>{product.cell.join(', ')}</dd>
              </div>
            </dl>
          </section>
        </div>

        {suggestedProducts.length > 0 && (
          <div className={styles.suggestedProducts}>
            <ProductsSlider
              title="You may also like"
              products={suggestedProducts}
            />
          </div>
        )}
      </div>
    </section>
  );
};
