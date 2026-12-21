import { Category, Product, ProductDetails } from '../types';
import { getAssetPath } from '../utils/assets';
import { getColorName } from '../utils/colors';

export type SortOrder = 'age' | 'title' | 'price';

const detailFiles: Record<Category, string> = {
  phones: 'api/phones.json',
  tablets: 'api/tablets.json',
  mac: 'api/macs.json',
  accessories: 'api/accessories.json',
};

export const categories: Array<{
  category: Category;
  label: string;
  path: string;
  tagline: string;
}> = [
  {
    category: 'phones',
    label: 'iPhone',
    path: '/phones',
    tagline: 'Pro. Beyond.',
  },
  {
    category: 'mac',
    label: 'Mac',
    path: '/mac',
    tagline: 'Supercharged by M4.',
  },
  {
    category: 'tablets',
    label: 'iPad',
    path: '/tablets',
    tagline: 'Light. Bright. Full of might.',
  },
  {
    category: 'accessories',
    label: 'Watch & Audio',
    path: '/accessories',
    tagline: 'Wear it. Hear it.',
  },
];

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(getAssetPath(path));

  if (!response.ok) {
    throw new Error(`Failed to load ${path}`);
  }

  return response.json();
}

const getNamespace = (itemId: string) =>
  itemId.replace(/-\d+(gb|tb|mm)-.*$/i, '');

interface RawProduct {
  id?: string | number;
  itemId?: string;
  namespaceId?: string;
  category: Category;
  name: string;
  price?: number;
  fullPrice?: number;
  priceDiscount?: number;
  priceRegular?: number;
  image?: string;
  images?: string[];
  year?: number;
  [key: string]: unknown;
}

function normalizeProduct(raw: RawProduct): Product {
  const itemId = String(raw.itemId ?? raw.id);
  const price = raw.price ?? raw.priceDiscount ?? raw.priceRegular ?? 0;

  return {
    ...(raw as unknown as Product),
    itemId,
    namespaceId: raw.namespaceId ?? getNamespace(itemId),
    price,
    fullPrice: raw.fullPrice ?? raw.priceRegular ?? price,
    image: getAssetPath(raw.image ?? raw.images?.[0] ?? ''),
    year: raw.year ?? 0,
  };
}

let catalogPromise: Promise<Product[]> | null = null;

export function loadProducts(): Promise<Product[]> {
  if (!catalogPromise) {
    catalogPromise = fetchJson<RawProduct[]>('api/products.json')
      .then(items => {
        const unique = new Map<string, Product>();

        items.forEach(item => {
          const product = normalizeProduct(item);

          unique.set(product.itemId, product);
        });

        return Array.from(unique.values());
      })
      .catch(error => {
        catalogPromise = null;
        throw error;
      });
  }

  return catalogPromise;
}

const detailsCache = new Map<Category, Promise<RawProduct[]>>();

export async function loadProductDetails(
  itemId: string,
): Promise<ProductDetails | undefined> {
  const catalog = await loadProducts();
  const base = catalog.find(product => product.itemId === itemId);

  if (!base) {
    return undefined;
  }

  if (!detailsCache.has(base.category)) {
    detailsCache.set(
      base.category,
      fetchJson<RawProduct[]>(detailFiles[base.category]),
    );
  }

  const rawList = await detailsCache.get(base.category)!;
  const raw = rawList.find(item => String(item.id ?? item.itemId) === itemId);

  if (!raw) {
    return undefined;
  }

  const details = normalizeProduct({ ...raw, ...{ itemId } });

  return {
    ...(raw as unknown as ProductDetails),
    ...details,
    price: base.price,
    fullPrice: base.fullPrice,
    images: ((raw.images as string[] | undefined) ?? [base.image]).map(
      getAssetPath,
    ),
    colorsAvailable: (raw.colorsAvailable as string[] | undefined) ?? [],
    capacityAvailable: (raw.capacityAvailable as string[] | undefined) ?? [],
    description: (raw.description as ProductDetails['description']) ?? [],
  };
}

const getDiscount = (product: Product) =>
  Math.max(0, product.fullPrice - product.price);

export function getModelName(product: Product): string {
  const withoutConfig = product.name.replace(/\s+\d+\s?(GB|TB|mm)\b.*$/i, '');

  if (withoutConfig !== product.name) {
    return withoutConfig;
  }

  if (!product.color) {
    return product.name;
  }

  const colorSuffix = new RegExp(`\\s+${getColorName(product.color)}$`, 'i');

  return product.name.replace(colorSuffix, '');
}

/** One entry per model: the cheapest configuration, with all its colours. */
export function groupByModel(products: Product[]): Product[] {
  const groups = new Map<string, Product[]>();

  products.forEach(product => {
    const list = groups.get(product.namespaceId) ?? [];

    list.push(product);
    groups.set(product.namespaceId, list);
  });

  return Array.from(groups.values()).map(group => {
    const sorted = [...group].sort((a, b) => a.price - b.price);
    const colors = Array.from(
      new Set(group.map(item => item.color).filter(Boolean) as string[]),
    );

    return {
      ...sorted[0],
      colors,
      modelName: getModelName(sorted[0]),
    };
  });
}

export function getBrandNewProducts(products: Product[], limit = 8) {
  const newest = groupByModel(products)
    .filter(product => product.year >= 2025)
    .sort((a, b) => b.year - a.year || b.price - a.price);
  const queues = new Map<string, Product[]>();

  newest.forEach(product => {
    queues.set(product.category, [
      ...(queues.get(product.category) ?? []),
      product,
    ]);
  });

  // Round-robin over categories so the slider shows a mix of devices.
  const mixed: Product[] = [];

  while (
    mixed.length < limit &&
    Array.from(queues.values()).some(q => q.length)
  ) {
    queues.forEach(queue => {
      const next = queue.shift();

      if (next && mixed.length < limit) {
        mixed.push(next);
      }
    });
  }

  return mixed;
}

export function getHotPriceProducts(products: Product[], limit = 10) {
  return groupByModel(products)
    .filter(product => getDiscount(product) > 0)
    .sort((a, b) => getDiscount(b) - getDiscount(a) || a.price - b.price)
    .slice(0, limit);
}

export function getSuggestedProducts(
  products: Product[],
  current: Pick<Product, 'itemId' | 'namespaceId' | 'category' | 'price'>,
  limit = 4,
) {
  // Same category first, then the rest, each ordered by price proximity.
  return groupByModel(products)
    .filter(item => item.namespaceId !== current.namespaceId)
    .sort(
      (a, b) =>
        Number(b.category === current.category) -
          Number(a.category === current.category) ||
        Math.abs(a.price - current.price) - Math.abs(b.price - current.price),
    )
    .slice(0, limit);
}

export function sortProducts(
  products: Product[],
  sortOrder: SortOrder | string,
): Product[] {
  const copy = [...products];

  switch (sortOrder) {
    case 'title':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case 'price':
      return copy.sort((a, b) => a.price - b.price);
    case 'age':
    default:
      return copy.sort((a, b) => b.year - a.year || b.price - a.price);
  }
}

export function filterProductsByQuery(
  products: Product[],
  query: string,
): Product[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  if (!words.length) {
    return products;
  }

  return products.filter(item => {
    const searchable = [item.name, item.category, item.color, item.capacity]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return words.every(word => searchable.includes(word));
  });
}
