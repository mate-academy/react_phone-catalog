import { CartItem } from '../../../../utils/types/CartItem';
import { CartItemCard } from '../CartItemCard';

type Props = {
  items: CartItem[];
  onRemove: (currentItemId: number) => void;
  onChangeQuantity: (currentItemId: number, change: number) => void;
  removingItemId: number | null;
};

export const CartList: React.FC<Props> = ({
  items,
  onRemove,
  onChangeQuantity,
  removingItemId,
}) => (
  <>
    {items.map(item => (
      <CartItemCard
        key={item.id}
        item={item}
        onRemove={onRemove}
        onChangeQuantity={onChangeQuantity}
        removingItemId={removingItemId}
      />
    ))}
  </>
);
