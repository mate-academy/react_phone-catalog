import { Product } from '@/types/Product';
import { getAssetUrl } from '@/utils/assetUrl';

export type Category = 'phones' | 'tablets' | 'accessories';

export interface ProductDescriptionBlock {
  title: string;
  text: string[];
}

export interface ProductDetails {
  id: string;
  category?: Category;
  namespaceId: string;
  name: string;
  capacityAvailable: string[];
  capacity: string;
  priceRegular: number;
  priceDiscount: number;
  colorsAvailable: string[];
  color: string;
  images: string[];
  description: ProductDescriptionBlock[];
  screen: string;
  resolution: string;
  processor: string;
  ram: string;
  camera: string;
  zoom: string;
  cell: string[];
}

const CATEGORY_FILES: Record<Category, string> = {
  phones: getAssetUrl('api/phones.json'),
  tablets: getAssetUrl('api/tablets.json'),
  accessories: getAssetUrl('api/accessories.json'),
};

const fetchJson = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  return response.json() as Promise<T>;
};

export const getProductKey = (
  product: Pick<Product, 'id' | 'itemId'>,
): string => String(product.itemId ?? product.id);

const shuffleArray = <T>(items: T[]): T[] => {
  const copy = [...items];

  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));

    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
};

export const getProducts = (): Promise<Product[]> =>
  fetchJson<Product[]>(getAssetUrl('api/products.json'));

export const getProductsByCategory = async (
  category: Category,
): Promise<Product[]> => {
  const products = await getProducts();

  return products.filter(item => item.category === category);
};

export const getProductDetailsByCategory = async (
  category: Category,
  itemId: string,
): Promise<ProductDetails> => {
  const items = await fetchJson<ProductDetails[]>(CATEGORY_FILES[category]);
  const found = items.find(item => item.id === itemId);

  if (!found) {
    throw new Error(`Product "${itemId}" not found in "${category}"`);
  }

  return {
    ...found,
    category: found.category ?? category,
  };
};

export const getProductById = async (
  idOrItemId: string,
  categoryHint?: Category,
): Promise<ProductDetails> => {
  if (categoryHint) {
    return getProductDetailsByCategory(categoryHint, idOrItemId);
  }

  const products = await getProducts();
  const baseProduct = products.find(
    item => item.itemId === idOrItemId || String(item.id) === idOrItemId,
  );

  if (baseProduct) {
    const targetItemId = baseProduct.itemId ?? String(baseProduct.id);

    return getProductDetailsByCategory(baseProduct.category, targetItemId);
  }

  const categories: Category[] = ['phones', 'tablets', 'accessories'];

  for (const category of categories) {
    const items = await fetchJson<ProductDetails[]>(CATEGORY_FILES[category]);
    const found = items.find(item => item.id === idOrItemId);

    if (found) {
      return {
        ...found,
        category: found.category ?? category,
      };
    }
  }

  throw new Error(`Product "${idOrItemId}" not found`);
};

export const getSuggestedProducts = async (
  currentProduct: Pick<ProductDetails, 'id' | 'category'>,
  allProducts?: Product[],
  limit = 12,
): Promise<Product[]> => {
  const catalog =
    allProducts && allProducts.length > 0 ? allProducts : await getProducts();

  const currentId = String(currentProduct.id);

  const candidates = catalog.filter(
    item =>
      (!currentProduct.category || item.category === currentProduct.category) &&
      getProductKey(item) !== currentId &&
      String(item.id) !== currentId,
  );

  return shuffleArray(candidates).slice(0, limit);
};
