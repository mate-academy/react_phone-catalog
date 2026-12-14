import { Breadcrumbs } from '../Breadcrumbs';
import { ProductDetail } from '../../types/ProductDetail';
import { useNavigate, useParams } from 'react-router-dom';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { getProductDetails } from '../../services/products';
import { ProductDetails } from '../ProductDetails/ProductDetails';
import { Loader } from '../Loader';
import { ErrorMessage } from '../ErrorMessage';
import { isCategory } from '../../utils/categories';
import styles from './ProductPage.module.scss';
import { ProductsSlider } from '../ProductsSlider';
import { getSuggestedProducts } from '../../utils/productsHelper';
import { Product } from '../../types/Product';

type Props = {
  products: Product[];
};

export const ProductPage: React.FC<Props> = ({ products }) => {
  const { category, productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ProductDetail>();
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const loadProduct = useCallback(() => {
    if (!isCategory(category) || !productId) {
      setIsLoading(false);

      return;
    }

    setIsLoading(true);
    setHasError(false);

    getProductDetails(category, productId)
      .then(setProduct)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, [category, productId]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const suggestedProducts = useMemo(
    () => (product ? getSuggestedProducts(products, product) : []),
    [products, product],
  );

  if (isLoading) {
    return <Loader />;
  }

  if (hasError) {
    return <ErrorMessage onReload={loadProduct} />;
  }

  if (!product) {
    return (
      <section className={styles.page}>
        {isCategory(category) && <Breadcrumbs category={category} />}

        <div className={styles.notFound}>
          <h1 className={styles.title}>Product was not found</h1>
          <img
            className={styles.notFoundImage}
            src={`${import.meta.env.BASE_URL}img/product-not-found.png`}
            alt="Product was not found"
          />
        </div>
      </section>
    );
  }

  const catalogProduct = products.find(item => item.itemId === product.id);

  return (
    <section className={styles.page}>
      <Breadcrumbs category={product.category} productName={product.name} />

      <button
        type="button"
        className={styles.back}
        onClick={() => navigate(-1)}
      >
        <i className="fa-solid fa-chevron-left" />
        Back
      </button>

      <h1 className={styles.title}>{product.name}</h1>
      <ProductDetails product={product} catalogProduct={catalogProduct} />
      <ProductsSlider title="You may also like" products={suggestedProducts} />
    </section>
  );
};
