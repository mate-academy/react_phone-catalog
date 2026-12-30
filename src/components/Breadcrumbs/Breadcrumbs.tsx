import { Link } from 'react-router-dom';
import styles from './Breadcrumbs.module.scss';

type Props = {
  title: string;
  parent?: {
    title: string;
    to: string;
  };
};

export const Breadcrumbs = ({ title, parent }: Props) => (
  <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
    <Link to="/" aria-label="Home" className={styles.homeLink}>
      <img
        src={`${import.meta.env.BASE_URL}img/icons/Home.svg`}
        alt=""
        width={16}
        height={16}
      />
    </Link>
    <img
      src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
      alt=""
      width={16}
      height={16}
    />
    {parent && (
      <>
        <Link to={parent.to}>{parent.title}</Link>

        <img
          src={`${import.meta.env.BASE_URL}img/icons/chevron-right.svg`}
          alt=""
          width={16}
          height={16}
        />
      </>
    )}
    <span aria-current="page">{title}</span>
  </nav>
);
