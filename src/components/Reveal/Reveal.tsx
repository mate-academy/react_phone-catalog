import { motion } from 'motion/react';
import type { PropsWithChildren } from 'react';

interface RevealProps {
  delay?: number;
  className?: string;
}

export const Reveal = ({
  children,
  delay = 0,
  className,
}: PropsWithChildren<RevealProps>) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -80px 0px' }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);
