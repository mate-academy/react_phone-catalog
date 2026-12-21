import { Link } from 'react-router-dom';

import { HomeIcon } from '../Header/Header';

import type { BreadcrumbItem } from '../../types/product';

type Props = {
  items: BreadcrumbItem[];
};

export const Breadcrumb = ({ items }: Props) => {
  return (
    <nav className="app-breadcrumb" aria-label="Breadcrumb">
      <Link to="/" aria-label="Home" className="app-breadcrumb__home">
        <HomeIcon />
      </Link>

      {items.map((item, index) => (
        <div className="app-breadcrumb__item" key={`${item.label}-${index}`}>
          <svg
            className="app-breadcrumb__chevron"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 3L11 8L6 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {item.to ? (
            <Link to={item.to}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
};
