import type { NavigationItem } from '../../../../types/NavigationItem';
import { NavLink } from 'react-router-dom';
import classNames from 'classnames';
import styles from './Header.module.scss';

type Props = {
  items: NavigationItem[];
  listClassName: string;
  itemClassName: string;
  onClick?: () => void;
};

export const Navigation: React.FC<Props> = ({
  items,
  listClassName,
  itemClassName,
  onClick,
}) => {
  return (
    <ul className={listClassName}>
      {items.map(item => (
        <li key={item.title} className={itemClassName}>
          <NavLink
            to={item.path}
            end={item.path === '/'}
            onClick={onClick}
            className={({ isActive }) =>
              classNames(styles.navLink, {
                [styles.activeNav]: isActive,
              })
            }
          >
            {item.title}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};
