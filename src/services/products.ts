import { BASE_URL } from '../constants/config';

import type {
  Product,
  ProductCategory,
  ProductDetails,
} from '../types/product';

const PRODUCTS_URL = `${BASE_URL}api/products.json`;
const SUGGESTED_PRODUCTS_LIMIT = 10;

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error('Unable to load products');
  }

  return response.json();
};

export const getProductsDetails = async (
  category: ProductCategory,
): Promise<ProductDetails[]> => {
  const response = await fetch(`${BASE_URL}api/${category}.json`);

  if (!response.ok) {
    throw new Error(`Unable to load ${category}`);
  }

  return response.json();
};

export const getProductDetails = async (
  productId: string,
): Promise<ProductDetails | null> => {
  const products = await getProducts();

  const product = products.find(item => item.itemId === productId);

  if (!product) {
    return null;
  }

  const productDetails = await getProductsDetails(product.category);

  return productDetails.find(details => details.id === productId) ?? null;
};

export const getSuggestedProducts = async (): Promise<Product[]> => {
  const products = await getProducts();

  const shuffledProducts = [...products];

  for (let i = shuffledProducts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledProducts[i], shuffledProducts[j]] = [
      shuffledProducts[j],
      shuffledProducts[i],
    ];
  }

  return shuffledProducts.slice(0, SUGGESTED_PRODUCTS_LIMIT);
};
