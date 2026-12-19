import { ReactNode } from 'react';
import styles from './PageTitle.module.scss';

type Props = {
  title: string;
  subtitle?: ReactNode;
};

export const PageTitle = ({ title, subtitle }: Props) => (
  <div className={styles.wrapper}>
    <h1 className={styles.title}>{title}</h1>
    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
  </div>
);
