import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Loader } from '../../components/Loader';
import { Reveal } from '../../components/Reveal';
import { useCatalog } from '../../hooks/useCatalog';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import {
  getBrandNewProducts,
  getHotPriceProducts,
  groupByModel,
} from '../../services/products';
import { CategoryLinks } from './components/CategoryLinks';
import { Perks } from './components/Perks';
import { PicturesSlider } from './components/PicturesSlider';
import { ProductsSlider } from './components/ProductsSlider';
import type { Category } from '../../types';
import styles from './HomePage.module.scss';

export const HomePage = () => {
  const { products, loading, error, reload } = useCatalog();

  useDocumentTitle();

  const { brandNew, hot, counts } = useMemo(() => {
    const models = groupByModel(products);
    const modelCounts: Partial<Record<Category, number>> = {};

    models.forEach(model => {
      modelCounts[model.category] = (modelCounts[model.category] ?? 0) + 1;
    });

    return {
      brandNew: getBrandNewProducts(products, 10),
      hot: getHotPriceProducts(products, 10),
      counts: modelCounts,
    };
  }, [products]);

  return (
    <div className={`container ${styles.page}`}>
      <h1 className="visually-hidden">Product Catalog</h1>

      <section className={styles.hero} aria-label="Highlights">
        <PicturesSlider />
      </section>

      {loading && <Loader count={4} />}

      {error && (
        <div className="empty-state">
          <h2>Something went wrong</h2>
          <p>We could not load the catalog.</p>
          <button type="button" className="btn btn-primary" onClick={reload}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          <Reveal className={styles.section}>
            <ProductsSlider
              title="The latest"
              subtitle="Take a look at what's new, right now."
              products={brandNew}
              showDiscount={false}
            />
          </Reveal>

          <section className={styles.section}>
            <h2 className={styles.title}>Shop by category</h2>
            <CategoryLinks counts={counts} />
          </section>

          <Reveal className={styles.section}>
            <ProductsSlider
              title="Hot prices"
              subtitle="Biggest savings on previous generations."
              products={hot}
            />
          </Reveal>

          <section className={styles.section}>
            <Perks />
          </section>

          <Reveal className={styles.cta}>
            <h2>Not sure what to pick?</h2>
            <p>Browse the whole lineup and compare models side by side.</p>
            <Link to="/phones" className="btn btn-primary">
              Explore iPhone
            </Link>
          </Reveal>
        </>
      )}
    </div>
  );
};
