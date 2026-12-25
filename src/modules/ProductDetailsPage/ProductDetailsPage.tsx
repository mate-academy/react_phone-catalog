import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useCart } from '../shared/context/CartContext';
import { useFavorites } from '../shared/context/FavoritesContext';
import { useEffect, useState } from 'react';
import type { DetailedProduct, Product } from '../../types';
import {
  getDetailedProduct,
  getProductVariant,
} from '../../services/detailedProducts';
import { getSuggestedProducts } from '../../services/products';
import { ProductCard } from '../shared/components/ProductCard';
import { Loader } from '../shared/components/Loader';
import { ErrorMessage } from '../shared/components/ErrorMessage';
import styles from './ProductDetailsPage.module.scss';
import classNames from 'classnames';

const getColorValue = (color: string) => {
  return color.replace(/\s+/g, ''); // Видаляємо пробіли
};

export const ProductDetailsPage = () => {
  const { productId } = useParams();
  const { cartItems, addToCart } = useCart();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const location = useLocation();
  const navigate = useNavigate();

  const [product, setProduct] = useState<DetailedProduct | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedCapacity, setSelectedCapacity] = useState('');
  const [suggestedProducts, setSuggestedProducts] = useState<Product[]>([]);
  const [isProductNotFound, setIsProductNotFound] = useState(false);
  const [retryCount, setRetryCount] = useState(0); //Цей стан буде лічильником спроб завантаження.

  useEffect(() => {
    if (!productId) {
      setIsLoading(false);
      setHasError(true);

      return;
    }

    setIsLoading(true);
    setHasError(false);
    setIsProductNotFound(false);
    setProduct(null);

    getSuggestedProducts(productId)
      .then(setSuggestedProducts)
      .catch(() => setSuggestedProducts([]));

    getDetailedProduct(productId)
      .then(data => {
        setProduct(data);
        setSelectedImage(data.images[0]);
        setSelectedColor(data.color);
        setSelectedCapacity(data.capacity);
      })
      .catch(error => {
        if (
          error instanceof Error &&
          error.message === 'Product was not found'
        ) {
          setIsProductNotFound(true);
        } else {
          setHasError(true);
        }
      })
      .finally(() => setIsLoading(false));
  }, [productId, retryCount]); //RetryCount змінюється, useEffect сам повторно завантажує товар

  const handleVariantChange = async (color: string, capacity: string) => {
    if (!product) {
      return;
    }

    try {
      const newProduct = await getProductVariant(
        product.namespaceId,
        color,
        capacity,
      );

      setProduct(newProduct);
      setSelectedColor(newProduct.color);
      setSelectedCapacity(newProduct.capacity);
      setSelectedImage(newProduct.images[0]);
    } catch (error) {}
  };

  if (isLoading) {
    return <Loader />;
  }

  if (isProductNotFound) {
    return <p className={styles.notFound}>Product was not found</p>;
  }

  if (hasError) {
    return (
      <ErrorMessage
        onRetry={() => {
          //Кнопка Try again лише скидає стани та збільшує лічильник
          setProduct(null);
          setIsLoading(true);
          setHasError(false);
          setSelectedImage('');
          setSelectedColor('');
          setSelectedCapacity('');
          setIsProductNotFound(false);
          setRetryCount(prev => prev + 1);
        }}
      />
    );
  }

  if (!product) {
    return null;
  }

  const extraInfo = [
    { name: 'Screen', value: product.screen },
    { name: 'Resolution', value: product.resolution },
    { name: 'Processor', value: product.processor },
    { name: 'RAM', value: product.ram },
  ];

  const techSpecs = [
    { name: 'Screen', value: product.screen },
    { name: 'Resolution', value: product.resolution },
    { name: 'Processor', value: product.processor },
    { name: 'RAM', value: product.ram },
    { name: 'Camera', value: product.camera },
    { name: 'Zoom', value: product.zoom },
    { name: 'Cell', value: product.cell.join(', ') },
  ];

  const productActionData = {
    id: product.id,
    itemId: product.id,
    name: product.name,
    price: product.priceDiscount,
    image: product.images[0],
  };

  const favorite = isFavorite(productActionData.id);
  const isAddedToCart = cartItems.some(
    item => item.product.itemId === product.id,
  );

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFromFavorites(productActionData.id);
    } else {
      addToFavorites(productActionData);
    }
  };

  return (
    <div className={styles.page}>
      <nav className={styles.page_breadcrumbs}>
        <Link className={styles.page_breadLink} to="/">
          <img src="./img/icons/Home.svg" alt="home" />
        </Link>

        <span>
          <img
            className={styles.iconArrow}
            src="./img/icons/Arrow.svg"
            alt=""
          />
        </span>

        <Link className={styles.page_breadLink} to={`/${product.category}`}>
          {product.category}
        </Link>

        <span>
          <img
            className={styles.iconArrow}
            src="./img/icons/Arrow.svg"
            alt=""
          />
        </span>

        <span>{product.name}</span>
      </nav>

      <button
        type="button"
        className={styles.page_backButton}
        onClick={() => {
          if (location.key !== 'default') {
            navigate(-1);
          } else {
            navigate('/');
          }
        }}
      >
        <img
          className={styles.iconBackArrow}
          src="./img/icons/Arrow.svg"
          alt="back"
        />
        <span>Back</span>
      </button>

      <h1 className={styles.page_title}>{product.name}</h1>

      <div className={styles.page_productLayout}>
        <div className={styles.page_productContent}>
          <div className={styles.gallery}>
            <div className={styles.gallery_mainImage}>
              <img
                className={styles.gallery_image}
                src={`./${selectedImage}`}
                alt={product.name}
              />
            </div>

            <div className={styles.gallery_thumbnails}>
              {product.images.map(image => (
                <button
                  key={image}
                  className={classNames(styles.gallery_imgButton, {
                    [styles.gallery_selectedThumbnail]: image === selectedImage,
                  })}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    className={styles.gallery_image}
                    src={`./${image}`}
                    alt={product.name}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className={styles.page_productInfo}>
            <div className={styles.options}>
              <h2 className={styles.options_title}>Available colors</h2>

              <div className={styles.options_colors}>
                {product.colorsAvailable.map(color => (
                  <label
                    key={color}
                    className={classNames(styles.options_colorButton, {
                      [styles.options_selectedColor]: color === selectedColor,
                    })}
                    style={{ backgroundColor: getColorValue(color) }}
                    aria-label={color}
                  >
                    <input
                      className={styles.options_colorInput}
                      type="radio"
                      name="color"
                      value={color}
                      checked={color === selectedColor}
                      onChange={() =>
                        handleVariantChange(color, selectedCapacity)
                      }
                    />
                  </label>
                ))}
              </div>

              <div className={styles.options_divider} />

              <div className={styles.options_capacities}>
                <h2
                  className={`${styles.options_title} ${styles.title_capacity}`}
                >
                  Select capacity
                </h2>

                {product.capacityAvailable.map(capacity => (
                  <label
                    key={capacity}
                    className={classNames(styles.options_capacityButton, {
                      [styles.options_selectedCapacity]:
                        capacity === selectedCapacity,
                    })}
                  >
                    <input
                      className={styles.options_capacityInput}
                      type="radio"
                      name="capacity"
                      value={capacity}
                      checked={capacity === selectedCapacity}
                      onChange={() =>
                        handleVariantChange(selectedColor, capacity)
                      }
                    />

                    {capacity}
                  </label>
                ))}
              </div>

              <div className={styles.options_divider} />
            </div>

            <div className={styles.prices}>
              <span className={styles.prices_price}>
                ${product.priceDiscount}
              </span>

              {product.priceRegular > product.priceDiscount && (
                <span className={styles.prices_oldPrice}>
                  ${product.priceRegular}
                </span>
              )}
            </div>

            <div className={styles.actions}>
              <button
                className={classNames(styles.actions_addToCart, {
                  [styles.actions_added]: isAddedToCart,
                  [styles.actions_noAdded]: !isAddedToCart,
                })}
                type="button"
                onClick={() => addToCart(productActionData)}
                disabled={isAddedToCart}
              >
                {isAddedToCart ? 'Added' : 'Add to cart'}
              </button>

              <button
                className={styles.actions_favorite}
                type="button"
                onClick={handleFavoriteClick}
                aria-label={
                  favorite ? 'Remove from favorites' : 'Add to favorites'
                }
              >
                <img
                  src={
                    favorite
                      ? './img/icons/Heart_Like.svg'
                      : './img/icons/Favorites.svg'
                  }
                  alt=""
                />
              </button>
            </div>

            <section className={styles.extraInfo}>
              {extraInfo.map(({ name, value }) => (
                <div className={styles.extraInfo_specification} key={name}>
                  <span className={styles.extraInfo_itemName}>{name}</span>
                  <span className={styles.extraInfo_itemOption}>
                    {value || '—'}
                  </span>
                </div>
              ))}
            </section>
          </div>
        </div>

        <section className={styles.about}>
          <h2 className={styles.about_title}>About</h2>

          {product.description.map(section => (
            <div key={section.title}>
              <h3 className={styles.about_sectionTitle}>{section.title}</h3>

              {section.text.map(paragraph => (
                <p key={paragraph} className={styles.about_paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </section>

        <section className={styles.techSpecs}>
          <h2 className={styles.techSpecs_title}>Tech specs</h2>

          {techSpecs.map(({ name, value }) => (
            <div className={styles.techSpecs_specification} key={name}>
              <span className={styles.techSpecs_itemName}>{name}</span>
              <span className={styles.techSpecs_itemOption}>
                {value || '—'}
              </span>
            </div>
          ))}
        </section>
      </div>

      <section className={styles.suggested}>
        <h2 className={styles.suggested_title}>You may also like</h2>

        <div className={styles.suggestedList}>
          {suggestedProducts.map(suggestedProduct => (
            <ProductCard key={suggestedProduct.id} product={suggestedProduct} />
          ))}
        </div>
      </section>
    </div>
  );
};
