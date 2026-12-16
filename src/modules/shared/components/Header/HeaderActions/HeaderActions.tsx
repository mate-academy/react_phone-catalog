import { useAppDispatch, useAppSelector } from '@store/hooks';
import { selectCartTotalItems } from '@store/selectors/cartSelectors';
import { selectFavoritesCount } from '@store/selectors/favoritesSelectors';
import { selectThemeMode } from '@store/selectors/themeSelectors';
import { toggleTheme } from '@store/slices/themeSlice';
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
  const dispatch = useAppDispatch();

  const cartCount = useAppSelector(selectCartTotalItems);
  const favoritesCount = useAppSelector(selectFavoritesCount);
  const theme = useAppSelector(selectThemeMode);

  const isDark = theme === 'dark';

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <div className={styles.actions}>
      <nav aria-label="User Actions">
        <ul className={styles.actionsList}>
          <li className={styles.actionItem}>
            <button
              type="button"
              className={styles.actionBlock}
              aria-label={
                isDark ? 'Switch to light theme' : 'Switch to dark theme'
              }
              onClick={handleToggleTheme}
            >
              <svg
                className={styles.themeIcon}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {isDark ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path
                      d="M12 2v2 M12 20v2
           M2 12h2 M20 12h2
           M4.93 4.93l1.42 1.42
           M17.65 17.65l1.42 1.42
           M4.93 19.07l1.42-1.42
           M17.65 6.35l1.42-1.42"
                    />
                  </>
                ) : (
                  <path
                    d="M20.9 13.35
         A9 9 0 0 1 10.65 3.1
         a9 9 0 1 0 10.25 10.25Z"
                  />
                )}
              </svg>
            </button>
          </li>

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
