import type { Product } from '../context/ShopContext';

export type BreadcrumbItem = {
  label: string;
  to?: string;
};

export type ProductDescription = {
  title: string;
  text?: string[];
};

export type ProductDetails = {
  id: string;
  namespaceId?: string;
  name: string;
  category?: string;
  images?: string[];
  colorsAvailable?: string[];
  color?: string;
  capacityAvailable?: string[];
  capacity?: string;
  priceDiscount?: number;
  priceRegular?: number;
  screen?: string;
  resolution?: string;
  processor?: string;
  ram?: string;
  camera?: string;
  zoom?: string;
  description?: ProductDescription[];
  year?: number;
  itemId?: string;
};

export type RawProduct = {
  id: string | number;
  itemId?: string;
  name: string;
  category: string;
  price?: number;
  fullPrice?: number;
  priceRegular?: number;
  priceDiscount?: number;
  image?: string;
  images?: string[];
  year?: number;
  screen?: string;
  capacity?: string;
  ram?: string;
  color?: string;
};

export type { Product };
