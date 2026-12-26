export type Category = 'phones' | 'tablets' | 'accessories';

export type Product = {
  id: string;
  category: Category;
  name: string;
  image: string;
  price: number;
  oldPrice?: number;
  screen: string;
  capacity: string;
  ram: string;
  year: number;
  color: string;
};

type ApiProduct = {
  id: number;
  itemId: string;
  category: Category;
  name: string;
  fullPrice: number;
  price: number;
  screen: string;
  capacity: string;
  color: string;
  ram: string;
  year: number;
  image: string;
};

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch('/api/products.json');

  if (!response.ok) {
    throw new Error('Failed to load products');
  }

  const products: ApiProduct[] = await response.json();

  return products.map(product => ({
    id: product.itemId,
    category: product.category,
    name: product.name,
    image: `/${product.image}`,
    price: product.price,
    oldPrice: product.fullPrice > product.price ? product.fullPrice : undefined,
    screen: product.screen,
    capacity: product.capacity,
    ram: product.ram,
    year: product.year,
    color: product.color,
  }));
};
