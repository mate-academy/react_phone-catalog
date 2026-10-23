import { Good } from './Good';

export type CartItem = {
  id: number;
  quantity: number;
  product: Good;
};
