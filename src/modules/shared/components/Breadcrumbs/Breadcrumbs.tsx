import './Breadcrumbs.scss';
import { LuChevronRight } from 'react-icons/lu';
import { Link, useLocation } from 'react-router-dom';
import type { Category } from '../../../../types/types';

type Props = {
  productCategory?: Category;
  productName?: string;
};

export function Breadcrumbs({ productCategory, productName }: Props) {
  const { pathname } = useLocation();

  if (productCategory && productName) {
    const categoryName = {
      phones: 'Phones',
      tablets: 'Tablets',
      accessories: 'Accessories',
    }[productCategory];

    return (
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/" className="breadcrumbs__home" aria-label="Home">
          <img src="/img/icons/Home.svg" alt="" />
        </Link>
        <div className="breadcrumbs__item breadcrumbs__item--category">
          <LuChevronRight aria-hidden="true" />
          <Link to={`/${productCategory}`} className="breadcrumbs__link active">
            {categoryName}
          </Link>
        </div>
        <div
          className="breadcrumbs__item breadcrumbs__item--current"
          aria-current="page"
        >
          <LuChevronRight aria-hidden="true" />
          <span className="breadcrumbs__current">{productName}</span>
        </div>
      </nav>
    );
  }

  const paths = pathname.split('/').filter(Boolean);

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/" className="breadcrumbs__home">
        <img src="/img/icons/Home.svg" alt="" />
      </Link>

      {paths.map((path, index) => (
        <div className="breadcrumbs__item" key={path}>
          <LuChevronRight />

          <Link
            to={`/${paths.slice(0, index + 1).join('/')}`}
            className={`breadcrumbs__link ${paths.length > 1 && index === 0 ? 'active' : ''}`}
          >
            {path.charAt(0).toUpperCase() + path.slice(1)}
          </Link>
        </div>
      ))}
    </nav>
  );
}
