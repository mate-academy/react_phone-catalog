import './CatalogTitle.scss';

type Props = {
  title: string;
  count?: number;
};

export function CatalogTitle({ count, title }: Props) {
  return (
    <div className="catalog-title">
      <h1 className="catalog-title__heading">{title}</h1>
      {count !== undefined && count > 0 ? (
        <p className="catalog-title__count">
          {count} {count === 1 ? 'model' : 'models'}
        </p>
      ) : (
        ''
      )}
    </div>
  );
}
