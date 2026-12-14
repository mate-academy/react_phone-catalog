import {
  BackButton,
  Breadcrumbs,
  Container,
  Loader,
  NotFoundState,
  ProductsSlider,
} from '@shared/components';

import { ProductAbout } from './components/ProductAbout';
import { ProductGallery } from './components/ProductGallery/ProductGallery';
import { ProductPurchasePanel } from './components/ProductPurchasePanel';
import { ProductTechSpecs } from './components/ProductTechSpecs';
import { useProductDetails } from './hooks';

import s from './ProductDetailsPage.module.scss';

export const ProductDetailsPage = () => {
  const {
    category,
    product,
    catalogProduct,
    suggestedProducts,
    isLoading,
    isError,
    refetch,
    handleBack,
    handleVariantChange,
  } = useProductDetails();

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return (
      <Container>
        <p>Something went wrong</p>

        <button type="button" onClick={() => refetch()}>
          Reload
        </button>
      </Container>
    );
  }

  if (!product) {
    return (
      <NotFoundState
        title="Product was not found"
        image="img/product-not-found.png"
        linkTo={`/${category}`}
        linkLabel="Back to category"
      />
    );
  }

  return (
    <Container className={s.page}>
      <div className={s.breadcrumbs}>
        <Breadcrumbs
          items={[
            { label: category, href: `/${category}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className={s.backButton}>
        <BackButton onClick={handleBack} />
      </div>

      <article aria-labelledby="product-title">
        <h1 id="product-title" className={s.title}>
          {product.name}
        </h1>

        <div className={s.product}>
          <section className={s.gallery} aria-label="Product gallery">
            <ProductGallery
              key={product.id}
              images={product.images}
              productName={product.name}
            />
          </section>

          <section
            className={s.details}
            aria-label="Product configuration and purchase"
          >
            <ProductPurchasePanel
              product={product}
              catalogProduct={catalogProduct}
              onVariantChange={handleVariantChange}
            />
          </section>
        </div>

        <div className={s.information}>
          <div className={s.about}>
            <ProductAbout description={product.description} />
          </div>

          <div className={s.techSpecs}>
            <ProductTechSpecs product={product} />
          </div>
        </div>
      </article>

      {suggestedProducts.length > 0 && (
        <div className={s.recommendations}>
          <ProductsSlider
            title="You may also like"
            products={suggestedProducts}
            showDiscount
          />
        </div>
      )}
    </Container>
  );
};
