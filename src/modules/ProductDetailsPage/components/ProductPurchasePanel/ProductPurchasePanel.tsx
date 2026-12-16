import { ProductActions } from '@shared/components/ProductActions';
import { ProductPrice } from '@shared/components/ProductPrice';
import { ProductSpecs } from '@shared/components/ProductSpecs';
import type { Product, ProductDetails } from '@shared/types';

import { CapacitySelector } from '../CapacitySelector';
import { ColorSelector } from '../ColorSelector';

import s from './ProductPurchasePanel.module.scss';

interface ProductPurchasePanelProps {
  product: ProductDetails;
  catalogProduct?: Product;
  onVariantChange: (color: string, capacity: string) => void;
}

export const ProductPurchasePanel = ({
  product,
  catalogProduct,
  onVariantChange,
}: ProductPurchasePanelProps) => {
  return (
    <div className={s.panel}>
      <div className={s.colors}>
        <ColorSelector
          colors={product.colorsAvailable}
          selectedColor={product.color}
          onColorChange={color => onVariantChange(color, product.capacity)}
        />
      </div>

      <div className={s.capacity}>
        <CapacitySelector
          capacities={product.capacityAvailable}
          selectedCapacity={product.capacity}
          onCapacityChange={capacity =>
            onVariantChange(product.color, capacity)
          }
        />
      </div>

      <div className={s.price}>
        <ProductPrice
          price={product.priceDiscount}
          fullPrice={product.priceRegular}
          showDiscount={product.priceDiscount < product.priceRegular}
          variant="details"
        />
      </div>

      <div className={s.actions}>
        {catalogProduct ? (
          <ProductActions product={catalogProduct} variant="details" />
        ) : (
          <p>This product is currently unavailable</p>
        )}
      </div>

      <div className={s.shortSpecs}>
        <ProductSpecs
          specs={[
            { label: 'Screen', value: product.screen },
            { label: 'Resolution', value: product.resolution },
            { label: 'Processor', value: product.processor },
            { label: 'RAM', value: product.ram },
          ]}
        />
      </div>
    </div>
  );
};
