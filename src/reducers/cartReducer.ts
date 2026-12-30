import { CartItem } from '../types/CartItem';
import { Product } from '../types/Product';

export type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'remove'; itemId: string }
  | { type: 'increase'; itemId: string }
  | { type: 'decrease'; itemId: string }
  | { type: 'clear' };

export const cartReducer = (
  state: CartItem[],
  action: CartAction,
): CartItem[] => {
  switch (action.type) {
    case 'add': {
      const isInCart = state.some(
        item => item.product.itemId === action.product.itemId,
      );

      if (isInCart) {
        return state;
      }

      return [
        ...state,
        {
          id: action.product.itemId,
          product: action.product,
          quantity: 1,
        },
      ];
    }

    case 'remove':
      return state.filter(item => item.product.itemId !== action.itemId);

    case 'increase':
      return state.map(item =>
        item.product.itemId === action.itemId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );

    case 'decrease':
      return state.map(item =>
        item.product.itemId === action.itemId
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      );

    case 'clear':
      return [];

    default:
      return state;
  }
};
