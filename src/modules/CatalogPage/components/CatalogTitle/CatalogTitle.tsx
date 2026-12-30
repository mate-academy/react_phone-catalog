import styles from './CatalogTitle.module.scss';

type Props = {
  title: string;
  count?: number;
};

export function CatalogTitle({ count, title }: Props) {
  return (
    <div className={styles['catalog-title']}>
      <h1 className={styles['catalog-title__heading']}>{title}</h1>
      {count !== undefined && count > 0 ? (
        <p className={styles['catalog-title__count']}>
          {count} {count === 1 ? 'model' : 'models'}
        </p>
      ) : (
        ''
      )}
    </div>
  );
}
