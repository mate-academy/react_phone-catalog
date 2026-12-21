import { CartItem, CartProduct, Product } from '../types';

export const MAX_QUANTITY = 10;
export const FREE_SHIPPING_FROM = 500;
const SHIPPING_COST = 19;

export const PROMO_CODES: Record<string, { label: string; percent: number }> = {
  WELCOME10: { label: '10% off your order', percent: 10 },
  PORTFOLIO15: { label: '15% off your order', percent: 15 },
};

export const clampQuantity = (value: number) =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.round(value) || 1));

const toCartProduct = (product: Product): CartProduct => ({
  itemId: product.itemId,
  category: product.category,
  name: product.name,
  price: product.price,
  fullPrice: product.fullPrice,
  image: product.image,
  capacity: product.capacity,
  color: product.color,
});

const isCartItem = (value: unknown): value is CartItem => {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const item = value as Partial<CartItem>;
  const product = item.product as Partial<CartProduct> | undefined;

  return (
    typeof item.id === 'string' &&
    typeof item.quantity === 'number' &&
    !!product &&
    typeof product.name === 'string' &&
    typeof product.price === 'number' &&
    typeof product.image === 'string'
  );
};

export function parseStoredCart(raw: string | null): CartItem[] {
  if (!raw) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .filter(isCartItem)
      .map(item => ({ ...item, quantity: clampQuantity(item.quantity) }));
  } catch {
    return [];
  }
}

export function addItem(items: CartItem[], product: Product, quantity = 1) {
  const existing = items.find(item => item.id === product.itemId);

  if (existing) {
    return items.map(item =>
      item.id === product.itemId
        ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
        : item,
    );
  }

  return [
    ...items,
    {
      id: product.itemId,
      quantity: clampQuantity(quantity),
      product: toCartProduct(product),
    },
  ];
}

export function syncWithCatalog(items: CartItem[], catalog: Product[]) {
  const byId = new Map(catalog.map(product => [product.itemId, product]));
  let changed = false;

  const next = items.flatMap(item => {
    const fresh = byId.get(item.id);

    if (!fresh) {
      return [item];
    }

    const product = toCartProduct(fresh);

    if (JSON.stringify(product) !== JSON.stringify(item.product)) {
      changed = true;

      return [{ ...item, product }];
    }

    return [item];
  });

  return changed ? next : items;
}

export interface Totals {
  quantity: number;
  subtotal: number;
  savings: number;
  discount: number;
  shipping: number;
  total: number;
}

export function computeTotals(items: CartItem[], promo: string | null): Totals {
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0,
  );
  const savings = items.reduce(
    (sum, item) =>
      sum +
      item.quantity * Math.max(0, item.product.fullPrice - item.product.price),
    0,
  );
  const percent = promo ? (PROMO_CODES[promo]?.percent ?? 0) : 0;
  const discount = Math.round(subtotal * percent) / 100;
  const afterDiscount = subtotal - discount;
  const shipping =
    items.length === 0 || afterDiscount >= FREE_SHIPPING_FROM
      ? 0
      : SHIPPING_COST;

  return {
    quantity,
    subtotal,
    savings,
    discount,
    shipping,
    total: afterDiscount + shipping,
  };
}
