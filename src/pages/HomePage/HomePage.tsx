import { Container } from '../../components/Container';
import { PicturesSlider } from '../../components/PicturesSlider';
import { ProductsSlider } from '../../components/ProductsSlider';
import { Categories } from '../../components/Categories';
import { Loader } from '../../components/Loader';
import { StatusMessage } from '../../components/StatusMessage';
import { useAsync } from '../../hooks/useAsync';
import {
  getHotPriceProducts,
  getNewestProducts,
  getProducts,
} from '../../utils/api';
import styles from './HomePage.module.scss';

export const HomePage = () => {
  const { data, loading, error, reload } = useAsync(getProducts, []);

  return (
    <Container>
      <h1 className={styles.title}>Welcome to Nice Gadgets store!</h1>

      <div className={styles.sections}>
        <PicturesSlider />

        {loading && <Loader />}

        {error && (
          <StatusMessage
            title="Something went wrong"
            actionLabel="Reload"
            onAction={reload}
          />
        )}

        {data && (
          <>
            <ProductsSlider
              title="Brand new models"
              products={getNewestProducts(data).slice(0, 12)}
            />
            <Categories products={data} />
            <ProductsSlider
              title="Hot prices"
              products={getHotPriceProducts(data).slice(0, 12)}
            />
          </>
        )}
      </div>
    </Container>
  );
};
