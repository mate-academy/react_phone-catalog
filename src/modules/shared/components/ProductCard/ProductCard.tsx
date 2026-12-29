import { FaRegHeart } from 'react-icons/fa6';
import type { Product } from '../../../../types/types';
import './ProductCard.scss';
import { Link } from 'react-router-dom';

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  return (
    <Link to={`/product/${product.itemId}`} className="product-card">
      <div className="product-card__img">
        <img src={product.image} alt={product.name} />
      </div>
      <h3 className="product-card__title">{product.name}</h3>
      <span className="product-card__price">
        {product.price}${' '}
        {product.fullPrice !== product.price && (
          <span className="product-card__price-discount">
            {product.fullPrice}$
          </span>
        )}
      </span>

      <div className="product-card__characteristics">
        <div className="product-card__characteristic">
          <span>Screen</span>
          <p>{product.screen}</p>
        </div>
        <div className="product-card__characteristic">
          <span>Capacity</span>
          <p>{product.capacity}</p>
        </div>
        <div className="product-card__characteristic">
          <span>RAM</span>
          <p>{product.ram}</p>
        </div>
      </div>

      <div className="product-card__buttons">
        <button className="product-card__add-to-cart">Add to cart</button>
        <button className="product-card__add-to-favorite">
          <FaRegHeart />
        </button>
      </div>
    </Link>
  );
}
