import { useMemo } from 'react';
import styles from './ProductsSlider.module.scss';
import arrowIcon from '@/icons/Arrow_Up.svg';
import { Product } from '@/types/Product';
import { ProductCard } from '@/modules/shared/components/ProductCard';
import { useHorizontalTrackScroll } from '@/modules/shared/hooks/useHorizontalTrackScroll';

type Props = {
  title: string;
  products: Product[];
  cartIds: Array<string | number>;
  favouriteIds: Array<string | number>;
  showFullPrice?: boolean;
  onAddToCart: (product: Product) => void;
  onToggleFavourite: (product: Product) => void;
};

const getProductKey = (product: Pick<Product, 'id' | 'itemId'>): string =>
  String(product.itemId ?? product.id);

export const ProductsSlider = ({
  title,
  products,
  cartIds,
  favouriteIds,
  showFullPrice = true,
  onAddToCart,
  onToggleFavourite,
}: Props) => {
  const {
    trackRef,
    canScrollPrev,
    canScrollNext,
    updateScrollButtons,
    scrollByStep,
  } = useHorizontalTrackScroll<HTMLDivElement>({
    itemSelector: '[data-slider-item]',
    depsCount: products.length,
  });

  const cartKeySet = useMemo(() => new Set(cartIds.map(String)), [cartIds]);
  const favouriteKeySet = useMemo(
    () => new Set(favouriteIds.map(String)),
    [favouriteIds],
  );

  if (products.length === 0) {
    return null;
  }

  return (
    <section className={styles.productsSlider}>
      <div className={styles.productsSlider__header}>
        <h2 className={styles.productsSlider__title}>{title}</h2>

        <div className={styles.productsSlider__buttons}>
          <button
            type="button"
            className={`btn ${styles.productsSlider__button} ${styles['productsSlider__button--prev']}`}
            aria-label="Previous products"
            disabled={!canScrollPrev}
            onClick={() => scrollByStep('prev')}
          >
            <img src={arrowIcon} alt="Previous products" />
          </button>

          <button
            type="button"
            className={`btn ${styles.productsSlider__button} ${styles['productsSlider__button--next']}`}
            aria-label="Next products"
            disabled={!canScrollNext}
            onClick={() => scrollByStep('next')}
          >
            <img src={arrowIcon} alt="Next products" />
          </button>
        </div>
      </div>

      <div
        className={styles.productsSlider__track}
        ref={trackRef}
        onScroll={updateScrollButtons}
      >
        {products.map(product => {
          const primaryKey = getProductKey(product);
          const fallbackKey = String(product.id);

          return (
            <div
              key={primaryKey}
              className={styles.productsSlider__item}
              data-slider-item
            >
              <ProductCard
                product={product}
                isAdded={
                  cartKeySet.has(primaryKey) || cartKeySet.has(fallbackKey)
                }
                isFavourite={
                  favouriteKeySet.has(primaryKey) ||
                  favouriteKeySet.has(fallbackKey)
                }
                showFullPrice={showFullPrice}
                onAddToCart={onAddToCart}
                onToggleFavourite={onToggleFavourite}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};
