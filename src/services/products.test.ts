import { describe, expect, it } from 'vitest';
import { makeProduct } from '../test/fixtures';
import {
  filterProductsByQuery,
  getBrandNewProducts,
  getHotPriceProducts,
  getModelName,
  getSuggestedProducts,
  groupByModel,
  sortProducts,
} from './products';

const catalog = [
  makeProduct(),
  makeProduct({
    itemId: 'apple-iphone-17-512gb-white',
    name: 'Apple iPhone 17 512GB White',
    capacity: '512GB',
    color: 'white',
    price: 999,
    fullPrice: 999,
  }),
  makeProduct({
    itemId: 'apple-iphone-11-64gb-black',
    namespaceId: 'apple-iphone-11',
    name: 'Apple iPhone 11 64GB Black',
    price: 500,
    fullPrice: 700,
    year: 2019,
  }),
  makeProduct({
    itemId: 'apple-ipad-air-128gb-blue',
    namespaceId: 'apple-ipad-air',
    category: 'tablets',
    name: 'Apple iPad Air 128GB Blue',
    price: 599,
    fullPrice: 599,
    year: 2026,
    color: 'blue',
  }),
];

describe('getModelName', () => {
  it('strips capacity and colour', () => {
    expect(getModelName(catalog[0])).toBe('Apple iPhone 17');
    expect(
      getModelName(
        makeProduct({
          name: 'Apple AirPods Pro 3 White',
          color: 'white',
          capacity: undefined,
        }),
      ),
    ).toBe('Apple AirPods Pro 3');
  });
});

describe('groupByModel', () => {
  it('returns one entry per model: cheapest config, all colours', () => {
    const models = groupByModel(catalog);
    const iphone17 = models.find(m => m.namespaceId === 'apple-iphone-17');

    expect(models).toHaveLength(3);
    expect(iphone17?.price).toBe(799);
    expect(iphone17?.colors).toEqual(['black', 'white']);
    expect(iphone17?.modelName).toBe('Apple iPhone 17');
  });
});

describe('selectors', () => {
  it('brand new = newest first, only recent years', () => {
    const names = getBrandNewProducts(catalog).map(p => p.namespaceId);

    expect(names).toEqual(['apple-ipad-air', 'apple-iphone-17']);
  });

  it('hot prices = largest absolute discount first', () => {
    const hot = getHotPriceProducts(catalog);

    expect(hot).toHaveLength(1);
    expect(hot[0].namespaceId).toBe('apple-iphone-11');
  });

  it('suggestions: same category first, other models, deterministic', () => {
    const suggested = getSuggestedProducts(catalog, catalog[0]);

    expect(suggested.map(p => p.namespaceId)).toEqual([
      'apple-iphone-11',
      'apple-ipad-air',
    ]);
    expect(getSuggestedProducts(catalog, catalog[0])).toEqual(suggested);
  });
});

describe('sortProducts / filterProductsByQuery', () => {
  it('sorts by price, title and age', () => {
    expect(sortProducts(catalog, 'price')[0].price).toBe(500);
    expect(sortProducts(catalog, 'title')[0].name).toBe(
      'Apple iPad Air 128GB Blue',
    );
    expect(sortProducts(catalog, 'age')[0].year).toBe(2026);
  });

  it('matches every word, case-insensitively', () => {
    expect(filterProductsByQuery(catalog, 'IPHONE white')).toHaveLength(1);
    expect(filterProductsByQuery(catalog, '  ')).toHaveLength(catalog.length);
    expect(filterProductsByQuery(catalog, 'zzz')).toHaveLength(0);
  });
});
