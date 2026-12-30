import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProductById, getSuggestedProducts } from '../../api/products';
import { Breadcrumbs } from '../shared/components/Breadcrumbs';
import { Loader } from '../shared/components/Loader';
import type { Product, ProductDetails } from '../../types/types';
import { getAssetUrl } from '../../utils/getAssetUrl';
import styles from './ProductPage.module.scss';
import { LuChevronLeft } from 'react-icons/lu';
import { ProductView } from './components/ProductView';
import { ProductActions } from './components/ProductActions';
import { ProductDescription } from './components/ProductDescription';
import { SectionWithSlider } from '../HomePage/components/SectionWithSlider';

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [suggested, setSuggested] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isActive = true;

    setIsLoading(true);
    setHasError(false);

    if (!id) {
      setProduct(null);
      setIsLoading(false);

      return () => {
        isActive = false;
      };
    }

    getProductById(id)
      .then(result => {
        if (isActive) {
          setProduct(result);
        }
      })
      .catch(() => {
        if (isActive) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [id]);

  const namespaceId = product?.namespaceId;

  useEffect(() => {
    if (!namespaceId) {
      return undefined;
    }

    let isActive = true;

    getSuggestedProducts(namespaceId)
      .then(result => {
        if (isActive) {
          setSuggested(result);
        }
      })
      .catch(() => {
        if (isActive) {
          setSuggested([]);
        }
      });

    return () => {
      isActive = false;
    };
  }, [namespaceId]);

  if (isLoading && !product) {
    return (
      <main
        className={`${styles['product-page']} ${styles['product-page--state']}`}
      >
        <div className={`container ${styles['product-page__state-content']}`}>
          <Loader label="Loading product details" />
        </div>
      </main>
    );
  }

  if (hasError) {
    return (
      <main
        className={`${styles['product-page']} ${styles['product-page--state']}`}
      >
        <div className={`container ${styles['product-page__state-content']}`}>
          <h1 className={styles['product-page__title']}>
            Could not load product details.
          </h1>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main
        className={`${styles['product-page']} ${styles['product-page--state']}`}
      >
        <div className={`container ${styles['product-page__state-content']}`}>
          <div className={styles['product-page__not-found']}>
            <img
              src={getAssetUrl('img/page-not-found.png')}
              alt=""
              className={styles['product-page__image']}
            />
            <h1 className={styles['product-page__title']}>
              Product was not found
            </h1>
            <p className={styles['product-page__text']}>
              The product you are looking for doesn&apos;t exist or has been
              removed.
            </p>
            <Link to="/" className={styles['product-page__link']}>
              Back to home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles['product-page']}>
      <div className="container">
        <Breadcrumbs
          productCategory={product.category}
          productName={product.name}
        />
        <button
          type="button"
          className={styles['product-page__back-button']}
          onClick={() => navigate(`/${product.category}`)}
        >
          <LuChevronLeft />
          <span>Back</span>
        </button>

        <h1 className={styles['product-page__title']}>{product.name}</h1>

        <div className={styles['product-page__top']}>
          <ProductView product={product} key={product.id} />
          <ProductActions product={product} />
        </div>

        <ProductDescription product={product} />
      </div>

      {suggested.length > 0 && (
        <div className={styles['product-page__suggested']}>
          <SectionWithSlider title="You may also like" products={suggested} />
        </div>
      )}
    </main>
  );
}
