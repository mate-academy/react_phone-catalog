import { NavLink } from 'react-router-dom';
import styles from './Nav.module.scss';
import { useContext, useMemo } from 'react';
import { CartContext } from '../../../../contexts/CartContext';
import { getTotalItems } from '../../../../utils/getTotalItems';
import { FavouritesContext } from '../../../../contexts/FavouritesContext';
import classNames from 'classnames';

type Props = {
  isMenuOpen: boolean;
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const Nav: React.FC<Props> = ({ isMenuOpen, setIsMenuOpen }) => {
  const { cartItems } = useContext(CartContext);
  const { favouritesGoods } = useContext(FavouritesContext);

  const totalCartItems = useMemo(() => {
    return getTotalItems(cartItems);
  }, [cartItems]);

  const getLinkClass = ({ isActive }: { isActive: boolean }) =>
    classNames(styles.link, {
      [styles.link_active]: isActive,
    });

  const closeMenu = () => {
    document.body.style.overflow = 'visible';

    setIsMenuOpen(false);
  };

  return (
    <div
      className={classNames(styles.container, {
        [styles.container_modal]: isMenuOpen,
      })}
    >
      <nav className={styles.list_container}>
        <ul className={styles.list}>
          <li className={styles.item}>
            <NavLink className={getLinkClass} to="/" onClick={closeMenu}>
              Home
            </NavLink>
          </li>

          <li className={styles.item}>
            <NavLink className={getLinkClass} to="phones" onClick={closeMenu}>
              Phones
            </NavLink>
          </li>

          <li className={styles.item}>
            <NavLink className={getLinkClass} to="tablets" onClick={closeMenu}>
              Tablets
            </NavLink>
          </li>

          <li className={styles.item}>
            <NavLink
              className={getLinkClass}
              to="accessories"
              onClick={closeMenu}
            >
              Accessories
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className={styles.buttons_container}>
        <NavLink
          to="favorites"
          className={({ isActive }) =>
            classNames(styles.button, styles.button_left, {
              [styles.button_active]: isActive,
            })
          }
          onClick={closeMenu}
        >
          <div className={styles.icon_container}>
            <div className={styles.icon_favourites}></div>

            {!!favouritesGoods.length && (
              <div className={styles.quantity}>{favouritesGoods.length}</div>
            )}
          </div>
        </NavLink>

        <NavLink
          to="cart"
          className={({ isActive }) =>
            classNames(styles.button, {
              [styles.button_active]: isActive,
            })
          }
          onClick={closeMenu}
        >
          <div className={styles.icon_container}>
            <div className={styles.icon_cart}></div>

            {!!totalCartItems && (
              <div className={styles.quantity}>{totalCartItems}</div>
            )}
          </div>
        </NavLink>
      </div>
    </div>
  );
};
