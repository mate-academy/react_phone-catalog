import { useAppSelector } from '@store/hooks';
import { selectCartTotalItems } from '@store/selectors/cartSelectors';
import { selectFavoritesCount } from '@store/selectors/favoritesSelectors';
import cn from 'classnames';
import { memo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import styles from './HeaderActions.module.scss';

interface HeaderActionsProps {
  onNavigate?: () => void;
}

const actions = [
  { to: '/favorites', label: 'Favorites', icon: 'heart' },
  { to: '/cart', label: 'Shopping Cart', icon: 'cart' },
];

const getLinkClass = ({ isActive }: { isActive: boolean }): string =>
  cn(styles.actionBlock, { [styles.isActive]: isActive });

export const HeaderActions = memo(({ onNavigate }: HeaderActionsProps) => {
  const { pathname, state } = useLocation();

  const cartCount = useAppSelector(selectCartTotalItems);
  const favoritesCount = useAppSelector(selectFavoritesCount);

  return (
    <div className={styles.actions}>
      <nav aria-label="User Actions">
        <ul className={styles.actionsList}>
          {actions.map(action => {
            const count = action.icon === 'cart' ? cartCount : favoritesCount;

            return (
              <li className={styles.actionItem} key={action.to}>
                <NavLink
                  to={action.to}
                  className={getLinkClass}
                  aria-label={
                    count > 0 ? `${action.label}: ${count} items` : action.label
                  }
                  state={pathname === action.to ? state : { fromApp: true }}
                  onClick={onNavigate}
                >
                  <span className={styles.iconWrapper}>
                    <svg className={styles.icon} aria-hidden="true">
                      <use
                        href={`${import.meta.env.BASE_URL}img/sprite.svg#icon-${action.icon}`}
                      />
                    </svg>

                    {count > 0 && (
                      <span className={styles.counter} aria-hidden="true">
                        {count > 99 ? '99+' : count}
                      </span>
                    )}
                  </span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
});

HeaderActions.displayName = 'HeaderActions';
