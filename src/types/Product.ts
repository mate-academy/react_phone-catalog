export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: number | string;
  itemId?: string;
  category: 'phones' | 'tablets' | 'accessories';
  name: string;
  price: number;
  fullPrice?: number;
  priceDiscount?: number;
  priceRegular?: number;
  screen: string;
  capacity: string;
  ram: string;
  color?: string;
  year?: number;
  image?: string;
  images?: string[];
}
