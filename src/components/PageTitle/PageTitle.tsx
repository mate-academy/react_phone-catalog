import React from 'react';
import styles from './PageTitle.module.scss';

type Props = {
  children: React.ReactNode;
  className?: string;
};

export const PageTitle: React.FC<Props> = ({ children, className = '' }) => {
  return <h1 className={`${styles.root} ${className}`.trim()}>{children}</h1>;
};
