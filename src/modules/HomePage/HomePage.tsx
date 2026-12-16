import { Container, ErrorState, Loader } from '@shared/components';
import { useGetProductsQuery } from '@store/api/catalogApi';

import { BrandNewModels } from './BrandNewModels';
import { Hero } from './Hero';
import { HotPrices } from './HotPrices';
import { ShopByCategory } from './ShopByCategory';

export const HomePage = () => {
  const {
    data: products,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetProductsQuery();

  if (isLoading || (isFetching && !products)) {
    return <Loader />;
  }

  if (isError) {
    return (
      <Container>
        <ErrorState onRetry={refetch} />
      </Container>
    );
  }

  return (
    <>
      <Hero />
      <BrandNewModels products={products ?? []} />
      <ShopByCategory products={products ?? []} />
      <HotPrices products={products ?? []} />
    </>
  );
};
