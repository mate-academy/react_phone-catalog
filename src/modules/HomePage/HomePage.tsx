import { useMemo } from 'react';
import styles from './HomePage.module.scss';
import bannerMobile1 from '@/images/banner-phones.png';
import bannerDesktop1 from '@/images/banner-phones--desktop.png';
import bannerMobile2 from '@/images/banner-phones2.png';
import bannerDesktop2 from '@/images/banner-phones2--desktop.png';
import bannerMobile3 from '@/images/banner-phones3.png';
import bannerDesktop3 from '@/images/banner-phones3--desktop.png';
import { Product } from '@/types/Product';
import { BannerSlider } from './components/BannerSlider';
import { ProductsSlider } from './components/ProductsSlider';
import { ShopByCategory } from './components/ShopByCategory';
import { useStore } from '../shared/context/StoreContext';

const bannerSlides = [
  {
    id: 'slide-1',
    imageMobile: bannerMobile1,
    imageDesktop: bannerDesktop1,
    alt: 'iPhone 14 Pro — Now available in our store',
    productHref: '/phones/apple-iphone-14-pro-128gb-spaceblack',
    ctaLabel: 'Order now',
  },
  {
    id: 'slide-2',
    imageMobile: bannerMobile2,
    imageDesktop: bannerDesktop2,
    alt: 'iPhone 14 Pro — Now available in our store',
    productHref: '/phones/apple-iphone-14-pro-256gb-gold',
    ctaLabel: 'Order now',
  },
  {
    id: 'slide-3',
    imageMobile: bannerMobile3,
    imageDesktop: bannerDesktop3,
    alt: 'iPhone 14 Pro — Now available in our store',
    productHref: 'phones/apple-iphone-14-pro-1tb-spaceblack',
    ctaLabel: 'Order now',
  },
];

const getBaseModelKey = (item: Product) => {
  if (item.itemId) {
    return item.itemId.replace(/-(?:\d+(?:gb|tb))(?:-.+)?$/i, '');
  }

  return item.name;
};

export const HomePage = () => {
  const { products, cartIds, favouriteIds, onAddToCart, onToggleFavourite } =
    useStore();

  const cartIdsArray = useMemo(() => Array.from(cartIds), [cartIds]);
  const favouriteIdsArray = useMemo(
    () => Array.from(favouriteIds),
    [favouriteIds],
  );

  const brandNewModels = useMemo(() => {
    const seenModels = new Set<string>();

    return products
      .filter(item => item.category === 'phones')
      .sort((a, b) => (b.year ?? 0) - (a.year ?? 0))
      .filter(item => {
        const key = getBaseModelKey(item);

        if (seenModels.has(key)) {
          return false;
        }

        seenModels.add(key);

        return true;
      })
      .slice(0, 10);
  }, [products]);

  const hotPricesProducts = useMemo(
    () =>
      [...products]
        .filter(
          item =>
            typeof item.fullPrice === 'number' && item.fullPrice > item.price,
        )
        .sort(
          (a, b) =>
            (b.fullPrice ?? b.price) -
            b.price -
            ((a.fullPrice ?? a.price) - a.price),
        )
        .slice(0, 10),
    [products],
  );

  return (
    <main className={styles.main}>
      <h1 className={styles.visuallyHidden}>Product Catalog</h1>
      <h2 className={styles.main__heading}>Welcome to Nice Gadgets store!</h2>

      <div className={styles.main__hero}>
        <BannerSlider slides={bannerSlides} />
      </div>

      <ProductsSlider
        title="Brand new models"
        products={brandNewModels}
        showFullPrice={false}
        cartIds={cartIdsArray}
        favouriteIds={favouriteIdsArray}
        onAddToCart={onAddToCart}
        onToggleFavourite={onToggleFavourite}
      />

      <ShopByCategory products={products} />

      <ProductsSlider
        title="Hot prices"
        products={hotPricesProducts}
        cartIds={cartIdsArray}
        favouriteIds={favouriteIdsArray}
        onAddToCart={onAddToCart}
        onToggleFavourite={onToggleFavourite}
      />
    </main>
  );
};
