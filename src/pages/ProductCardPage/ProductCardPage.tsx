import style from './ProductCardPage.module.scss';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProductDetails } from '../../types/ProductDetails';
import { getProductDetailsByCategory, getProducts } from '../../utils/api';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { BackButton } from '../../components/BackButton';
import { Loader } from '../../components/Loader';

export const ProductCardPage = () => {
  const { productId } = useParams();
  const [productDetail, setProductDetail] = useState<ProductDetails>();

  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setHasError(false);
    setIsLoading(true);

    getProducts()
      .then(loaded => {
        const foundProduct = loaded.find(p => p.itemId === productId);

        if (!foundProduct) {
          setProductDetail(undefined);
          throw new Error();
        }

        return getProductDetailsByCategory(foundProduct.category).then(detail =>
          setProductDetail(detail.find(d => d.id === productId)),
        );
      })
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, [productId]);

  return (
    <div className={style.detail}>
      {isLoading && <Loader />}

      {(hasError || (!isLoading && !productDetail)) && (
        <div className={style.notFound}>
          <div className={style.notFound__back}>
            <BackButton />
          </div>
          <h1 className={style.notFound__text}>Product was not found</h1>
          <img
            src="/img/product-not-found.png"
            alt="Product not found"
            className={style.notFound__img}
          />
        </div>
      )}

      {productDetail && (
        <div>
          <Breadcrumbs
            type={productDetail.category}
            productId={productDetail.name}
          />
          <BackButton />
          <h1></h1>
        </div>
      )}
    </div>
  );
};
