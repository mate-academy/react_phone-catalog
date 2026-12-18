import { Product } from '../../context/ShopContext';
import { ProductCard } from '../ProductCard/ProductCard';
export const ProductsList = ({ products }: { products: Product[] }) => (
  <div className="products-grid">
    {products.map(p => (
      <ProductCard key={p.id} product={p} />
    ))}
  </div>
);
