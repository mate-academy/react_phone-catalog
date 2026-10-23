import { CartItem } from '../../../../utils/types/CartItem';
import { CartItemCard } from '../CartItemCard';

type Props = {
  items: CartItem[];
  onRemove: (currentItemId: number) => void;
};

export const CartList: React.FC<Props> = ({ items, onRemove }) => (
  <>
    {items.map(item => (
      <CartItemCard key={item.id} item={item} onRemove={onRemove} />
    ))}
  </>
);
