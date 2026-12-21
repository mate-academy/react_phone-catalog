import { describe, expect, it } from 'vitest';
import { makeProduct } from '../test/fixtures';
import {
  addItem,
  clampQuantity,
  computeTotals,
  MAX_QUANTITY,
  parseStoredCart,
  syncWithCatalog,
} from './cartLogic';

describe('clampQuantity', () => {
  it('keeps values within 1..MAX', () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(-4)).toBe(1);
    expect(clampQuantity(NaN)).toBe(1);
    expect(clampQuantity(3.4)).toBe(3);
    expect(clampQuantity(99)).toBe(MAX_QUANTITY);
  });
});

describe('addItem', () => {
  it('adds a new product with quantity 1', () => {
    const items = addItem([], makeProduct());

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      id: 'apple-iphone-17-256gb-black',
      quantity: 1,
    });
  });

  it('increments quantity instead of duplicating, up to the limit', () => {
    let items = addItem([], makeProduct());

    for (let i = 0; i < 20; i += 1) {
      items = addItem(items, makeProduct());
    }

    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(MAX_QUANTITY);
  });
});

describe('parseStoredCart', () => {
  it('returns [] for empty, broken or non-array data', () => {
    expect(parseStoredCart(null)).toEqual([]);
    expect(parseStoredCart('{oops')).toEqual([]);
    expect(parseStoredCart('{"a":1}')).toEqual([]);
  });

  it('drops malformed items and clamps quantities', () => {
    const good = addItem([], makeProduct())[0];
    const raw = JSON.stringify([
      { ...good, quantity: 500 },
      { id: 5 },
      null,
      { id: 'x', quantity: 1, product: { name: 1 } },
    ]);
    const parsed = parseStoredCart(raw);

    expect(parsed).toHaveLength(1);
    expect(parsed[0].quantity).toBe(MAX_QUANTITY);
  });
});

describe('computeTotals', () => {
  const cheap = addItem([], makeProduct({ price: 100, fullPrice: 120 }));

  it('charges shipping under the free-shipping threshold', () => {
    const totals = computeTotals(cheap, null);

    expect(totals).toMatchObject({
      subtotal: 100,
      savings: 20,
      shipping: 19,
      total: 119,
    });
  });

  it('gives free shipping from $500 and applies promo codes', () => {
    const items = addItem([], makeProduct({ price: 600, fullPrice: 600 }));
    const totals = computeTotals(items, 'WELCOME10');

    expect(totals.discount).toBe(60);
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(540);
  });

  it('ignores unknown promo codes and handles an empty cart', () => {
    expect(computeTotals(cheap, 'NOPE').discount).toBe(0);
    expect(computeTotals([], null)).toMatchObject({
      quantity: 0,
      shipping: 0,
      total: 0,
    });
  });
});

describe('syncWithCatalog', () => {
  it('refreshes price and image from the catalog', () => {
    const items = addItem([], makeProduct({ price: 700 }));
    const synced = syncWithCatalog(items, [
      makeProduct({ price: 650, image: '/new.webp' }),
    ]);

    expect(synced[0].product.price).toBe(650);
    expect(synced[0].product.image).toBe('/new.webp');
  });

  it('keeps the same array when nothing changed', () => {
    const items = addItem([], makeProduct());

    expect(syncWithCatalog(items, [makeProduct()])).toBe(items);
  });
});
