import { Good } from '../../../../utils/types/Good';
import { ProductCard } from '../../../shared/components/ProductCard';

type Props = {
  goods: Good[];
  catalog?: boolean;
  productDetailsPage?: boolean;
};

export const ProductList: React.FC<Props> = ({
  goods,
  catalog,
  productDetailsPage = false,
}) => (
  <>
    {goods.map(good => (
      <ProductCard
        key={good.id}
        good={good}
        catalog={catalog}
        productDetailsPage={productDetailsPage}
      />
    ))}
  </>
);
