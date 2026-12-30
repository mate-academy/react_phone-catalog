import { FaRegHeart } from 'react-icons/fa6';
import { LuShoppingBag } from 'react-icons/lu';
import { NavLink } from 'react-router-dom';
import { useCart } from '../../../../context/CartContext';
import { useFavorites } from '../../../../context/FavoritesContext';
import styles from '../Header/Header.module.scss';

type Props = {
  onNavigate?: () => void;
};

export function HeaderActions({ onNavigate }: Props) {
  const { totalQuantity } = useCart();
  const { favorites } = useFavorites();

  return (
    <>
      <NavLink
        to="/favorites"
        className={styles.header__button}
        aria-label={`Favorites, ${favorites.length}`}
        onClick={onNavigate}
      >
        <span className={styles.header__icon}>
          <FaRegHeart />
          {favorites.length > 0 && (
            <span className={styles.header__count}>{favorites.length}</span>
          )}
        </span>
      </NavLink>
      <NavLink
        to="/cart"
        className={styles.header__button}
        aria-label={`Cart, ${totalQuantity}`}
        onClick={onNavigate}
      >
        <span className={styles.header__icon}>
          <LuShoppingBag />
          {totalQuantity > 0 && (
            <span className={styles.header__count}>{totalQuantity}</span>
          )}
        </span>
      </NavLink>
    </>
  );
}
