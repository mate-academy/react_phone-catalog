export type Category = 'phones' | 'tablets' | 'mac' | 'accessories';

interface DescriptionBlock {
  title: string;
  text: string[];
}

export interface Product {
  itemId: string;
  namespaceId: string;
  category: Category;
  name: string;
  price: number;
  fullPrice: number;
  image: string;
  year: number;
  screen?: string;
  capacity?: string;
  color?: string;
  ram?: string;
  /** Name without capacity/colour (set by groupByModel). */
  modelName?: string;
  /** Colours of every configuration of this model (set by groupByModel). */
  colors?: string[];
}

export interface ProductDetails extends Product {
  images: string[];
  colorsAvailable: string[];
  capacityAvailable: string[];
  description: DescriptionBlock[];
  resolution?: string;
  processor?: string;
  camera?: string;
  zoom?: string;
  battery?: string;
  cell?: string[];
}

export interface CartProduct {
  itemId: string;
  category: Category;
  name: string;
  price: number;
  fullPrice: number;
  image: string;
  capacity?: string;
  color?: string;
}

export interface CartItem {
  id: string;
  quantity: number;
  product: CartProduct;
}
