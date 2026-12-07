import style from './ProductDetailsPage.module.scss';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import cn from 'classnames';
import { Product } from '../../types/Product';
import { ProductDetails } from '../../types/ProductDetails';
import {
  getProductDetailsByCategory,
  getProducts,
  getSuggestedProducts,
} from '../../utils/api';
import { getColorHex } from '../../utils/colors';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { BackButton } from '../../components/BackButton';
import { Loader } from '../../components/Loader';
import { ProductSlider } from '../../components/ProductSlider';

type Spec = { name: string; value: string };

const getShortSpecs = (details: ProductDetails): Spec[] => [
  { name: 'Screen', value: details.screen },
  { name: 'Resolution', value: details.resolution },
  { name: 'Processor', value: details.processor },
  { name: 'RAM', value: details.ram },
];

const getTechSpecs = (details: ProductDetails): Spec[] => {
  const specs: Spec[] = [
    ...getShortSpecs(details),
    { name: 'Built in memory', value: details.capacity },
  ];

  if (details.camera) {
    specs.push({ name: 'Camera', value: details.camera });
  }

  if (details.zoom) {
    specs.push({ name: 'Zoom', value: details.zoom });
  }

  specs.push({ name: 'Cell', value: details.cell.join(', ') });

  return specs;
};

const CAPACITY_UNITS = ['GB', 'TB'];

const formatCapacity = (capacity: string) => {
  const unit = CAPACITY_UNITS.find(u => capacity.toUpperCase().endsWith(u));

  if (!unit) {
    return capacity;
  }

  const value = capacity.slice(0, -unit.length).trim();

  return `${value} ${unit}`;
};

export const ProductDetailsPage = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product>();
  const [productDetail, setProductDetail] = useState<ProductDetails>();
  const [selectedImage, setSelectedImage] = useState(0);
  const [variants, setVariants] = useState<ProductDetails[]>([]);
  const [suggested, setSuggested] = useState<Product[]>([]);

  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { isInCart, addToCart } = useCart();
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

  useEffect(() => {
    let isCancelled = false;

    setHasError(false);
    setIsLoading(true);
    setProduct(undefined);
    setProductDetail(undefined);
    setVariants([]);
    setSuggested([]);
    setSelectedImage(0);

    getProducts()
      .then(loaded => {
        const foundProduct = loaded.find(p => p.itemId === productId);

        if (!foundProduct) {
          return undefined;
        }

        return getProductDetailsByCategory(foundProduct.category).then(
          details => {
            const foundDetail = details.find(d => d.id === productId);
            const modelVariants = foundDetail
              ? details.filter(d => d.namespaceId === foundDetail.namespaceId)
              : [];

            return {
              product: foundProduct,
              detail: foundDetail,
              variants: modelVariants,
              suggested: getSuggestedProducts(loaded, foundProduct.itemId),
            };
          },
        );
      })
      .then(result => {
        if (!isCancelled) {
          setProduct(result?.product);
          setProductDetail(result?.detail);
          setVariants(result?.variants ?? []);
          setSuggested(result?.suggested ?? []);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [productId]);

  const isNotFound = !isLoading && !hasError && !productDetail;

  const handleColorChange = (color: string) => {
    const nextVariant = variants.find(
      v => v.color === color && v.capacity === productDetail?.capacity,
    );

    if (nextVariant) {
      navigate(`/product/${nextVariant.id}`);
    }
  };

  const handleCapacityChange = (capacity: string) => {
    const nextVariant = variants.find(
      v => v.capacity === capacity && v.color === productDetail?.color,
    );

    if (nextVariant) {
      navigate(`/product/${nextVariant.id}`);
    }
  };

  return (
    <div className={style.detail}>
      {isLoading && <Loader />}

      {hasError && (
        <div className={style.notFound}>
          <div className={style.notFound__back}>
            <BackButton />
          </div>
          <h1 className={style.notFound__text}>Something went wrong</h1>
          <img
            src="./img/product-not-found.png"
            alt="Product not found"
            className={style.notFound__img}
          />
        </div>
      )}

      {isNotFound && (
        <div className={style.notFound}>
          <div className={style.notFound__back}>
            <BackButton />
          </div>
          <h1 className={style.notFound__text}>Product was not found</h1>
          <img
            src="./img/product-not-found.png"
            alt="Product not found"
            className={style.notFound__img}
          />
        </div>
      )}

      {product && productDetail && (
        <div>
          <Breadcrumbs
            type={productDetail.category}
            productId={productDetail.name}
          />
          <BackButton />
          <h2 className={style.detail__title}>{productDetail.name}</h2>

          <div className={style.itemDetail}>
            <div className={style.itemDetail__imgs}>
              {productDetail.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  aria-label={`Show photo ${index + 1}`}
                  className={cn(style.itemDetail__thumb, {
                    [style['itemDetail__thumb--active']]:
                      index === selectedImage,
                  })}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={`./${image}`}
                    alt=""
                    className={style.itemDetail__img}
                  />
                </button>
              ))}
            </div>

            <div className={style.itemDetail__photo}>
              <img
                src={`./${productDetail.images[selectedImage]}`}
                alt={productDetail.name}
                className={style.itemDetail__photoImg}
              />
            </div>

            <div className={style.controls}>
              <span className={style.controls__id}>ID: {product.id}</span>

              <div className={style.controls__inner}>
                <div className={style.controls__section}>
                  <p className={style.controls__label}>Available colors</p>
                  <ul className={style.colors}>
                    {productDetail.colorsAvailable.map(color => (
                      <li key={color}>
                        <button
                          type="button"
                          aria-label={color}
                          aria-pressed={color === productDetail.color}
                          className={cn(style.swatch, {
                            [style['swatch--active']]:
                              color === productDetail.color,
                          })}
                          onClick={() => handleColorChange(color)}
                        >
                          <span
                            className={style.swatch__color}
                            style={{ backgroundColor: getColorHex(color) }}
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={style.controls__section}>
                  <p className={style.controls__label}>Select capacity</p>
                  <ul className={style.capacities}>
                    {productDetail.capacityAvailable.map(capacity => (
                      <li key={capacity}>
                        <button
                          type="button"
                          aria-pressed={capacity === productDetail.capacity}
                          className={cn(style.capacity, {
                            [style['capacity--active']]:
                              capacity === productDetail.capacity,
                          })}
                          onClick={() => handleCapacityChange(capacity)}
                        >
                          {formatCapacity(capacity)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={style.buy}>
                  <div className={style.buy__prices}>
                    <span className={style.buy__price}>
                      ${productDetail.priceDiscount}
                    </span>
                    {productDetail.priceRegular >
                      productDetail.priceDiscount && (
                      <span className={style.buy__fullPrice}>
                        ${productDetail.priceRegular}
                      </span>
                    )}
                  </div>

                  <div className={style.buy__actions}>
                    <button
                      type="button"
                      className={style.buy__add}
                      disabled={isInCart(product.id)}
                      onClick={() => addToCart(product)}
                    >
                      {isInCart(product.id) ? 'Added to cart' : 'Add to cart'}
                    </button>

                    <button
                      type="button"
                      className={style.buy__fav}
                      aria-label="Add to favorites"
                      onClick={() =>
                        isFavorite(product.id)
                          ? removeFromFavorites(product.id)
                          : addToFavorites(product)
                      }
                    >
                      <img
                        src={
                          isFavorite(product.id)
                            ? './img/heart_like.png'
                            : './img/Favorites(Empty).png'
                        }
                        alt=""
                        className={style.buy__favIcon}
                      />
                    </button>
                  </div>

                  <dl className={style.shortSpecs}>
                    {getShortSpecs(productDetail).map(({ name, value }) => (
                      <div key={name} className={style.shortSpec}>
                        <dt className={style.shortSpecName}>{name}</dt>
                        <dd className={style.shortSpecValue}>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className={style.info}>
            <section className={style.about}>
              <h3 className={style.infoTitle}>About</h3>

              <div className={style.articles}>
                {productDetail.description.map(({ title, text }) => (
                  <article key={title} className={style.article}>
                    <h4 className={style.article__title}>{title}</h4>
                    {text.map((paragraph, index) => (
                      <p key={index} className={style.article__paragraph}>
                        {paragraph}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            </section>

            <section className={style.techSpecsBlock}>
              <h3 className={style.infoTitle}>Tech specs</h3>

              <dl className={style.techSpecs}>
                {getTechSpecs(productDetail).map(({ name, value }) => (
                  <div key={name} className={style.techSpec}>
                    <dt className={style.techSpecName}>{name}</dt>
                    <dd className={style.techSpecValue}>{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {suggested.length > 0 && (
            <ProductSlider title="You may also like" products={suggested} />
          )}
        </div>
      )}
    </div>
  );
};
