import { Category } from '../../types/Category';
import style from './Breadcrumbs.module.scss';
import { Link } from 'react-router-dom';

type Props = {
  type: Category;
  productId?: string;
};

const BREADCRUMB_MAP: Record<Category, string> = {
  phones: 'Phones',
  tablets: 'Tablets',
  accessories: 'Accessories',
  favorites: 'Favorites',
};

export const Breadcrumbs: React.FC<Props> = ({ type, productId }) => {
  const LOWERCASE_BREADCRUMB_MAP = Object.fromEntries(
    Object.entries(BREADCRUMB_MAP).map(([key, value]) => [
      key,
      value.toLowerCase(),
    ]),
  ) as Record<Category, string>;

  return (
    <div className={style.breadcrumbs}>
      <Link to={'/'} className={style.breadcrumbs__link}>
        <img
          src="./img/Home.png"
          alt="Home"
          aria-label="Home"
          className={style.breadcrumbs__img}
        />
      </Link>
      <img
        src="./img/ArrowRight.png"
        alt="Arrow right"
        aria-label="Arrow right"
        className={style.breadcrumbs__img}
      />
      <Link
        to={`/${LOWERCASE_BREADCRUMB_MAP[type]}`}
        className={style.breadcrumbs__text}
      >
        {BREADCRUMB_MAP[type]}
      </Link>
      {productId && (
        <>
          <img
            src="./img/ArrowRight.png"
            alt="Arrow right"
            aria-label="Arrow right"
            className={style.breadcrumbs__img}
          />
          <span className={style.breadcrumbs__productText}>{productId}</span>
        </>
      )}
    </div>
  );
};
