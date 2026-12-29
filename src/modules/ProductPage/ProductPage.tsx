import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProductById } from '../../api/products';
import { Breadcrumbs } from '../shared/components/Breadcrumbs/Breadcrumbs';
import { Loader } from '../shared/components/Loader';
import type { ProductDetails } from '../../types/types';
import './ProductPage.scss';
import { LuChevronLeft } from 'react-icons/lu';

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isActive = true;

    setIsLoading(true);
    setHasError(false);
    setProduct(null);

    if (!id) {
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

  if (isLoading) {
    return (
      <main className="product-page product-page--state">
        <div className="container product-page__state-content">
          <Loader label="Loading product details" />
        </div>
      </main>
    );
  }

  if (hasError) {
    return (
      <main className="product-page product-page--state">
        <div className="container product-page__state-content">
          <h1 className="product-page__title">
            Could not load product details.
          </h1>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="product-page product-page--state">
        <div className="container product-page__state-content">
          <div className="product-page__not-found">
            <img
              src="/img/page-not-found.png"
              alt=""
              className="product-page__image"
            />
            <h1 className="product-page__title">Product was not found</h1>
            <p className="product-page__text">
              The product you are looking for doesn&apos;t exist or has been
              removed.
            </p>
            <Link to="/" className="product-page__link">
              Back to home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="product-page">
      <div className="container">
        <Breadcrumbs
          productCategory={product.category}
          productName={product.name}
        />
        <button
          type="button"
          className="product-page__back-button"
          onClick={() => navigate(-1)}
        >
          <LuChevronLeft />
          <p>Back</p>
        </button>
      </div>
    </main>
  );
}
