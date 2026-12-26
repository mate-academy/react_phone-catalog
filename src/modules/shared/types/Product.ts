export type CategoryName = 'phones' | 'tablets' | 'accessories';

export interface Product {
  id: number;
  category: CategoryName;
  itemId: string;
  name: string;
  fullPrice: number;
  price: number;
  screen: string;
  capacity: string;
  color: string;
  ram: string;
  year: number;
  image: string;
}
