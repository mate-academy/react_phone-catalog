import type { DetailedProduct } from '../types';

export const getDetailedProduct = async (
  productId: string,
): Promise<DetailedProduct> => {
  const categories = ['phones', 'tablets', 'accessories'];
  const requests = categories.map(category => fetch(`./api/${category}.json`));
  const responses = await Promise.all(requests);

  if (responses.some(response => !response.ok)) {
    throw new Error('Failed to fetch detailed products');
  }

  const products = await Promise.all(
    responses.map(response => response.json() as Promise<DetailedProduct[]>),
  );

  const allProducts = products.flat(); // Об'єднуємо декілька масивів в один

  const product = allProducts.find(item => item.id === productId);

  if (!product) {
    throw new Error('Product was not found');
  }

  return product;
};
