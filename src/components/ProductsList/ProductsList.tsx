import { motion } from 'motion/react';
import { ProductCard } from '../ProductCard';
import { Product } from '../../types';
import styles from './ProductsList.module.scss';

interface ProductsListProps {
  products: Product[];
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export const ProductsList = ({ products }: ProductsListProps) => (
  <motion.div
    className={styles.list}
    variants={container}
    initial="hidden"
    animate="show"
    key={products.map(product => product.itemId).join('|')}
  >
    {products.map(product => (
      <motion.div key={product.itemId} variants={item}>
        <ProductCard product={product} />
      </motion.div>
    ))}
  </motion.div>
);
