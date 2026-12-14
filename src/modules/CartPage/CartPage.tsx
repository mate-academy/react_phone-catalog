import { BackButton, Container } from '@shared/components';
import { useBackNavigation } from '@shared/hooks';

import { useAppSelector } from '@store/hooks';
import { selectCartItems } from '@store/selectors/cartSelectors';

import { CartList } from './components/CartList';
import { CartSummary } from './components/CartSummary';

import s from './CartPage.module.scss';

export const CartPage = () => {
  const items = useAppSelector(selectCartItems);
  const handleBack = useBackNavigation();

  const isEmpty = items.length === 0;

  return (
    <Container className={s.page}>
      <div className={s.backButton}>
        <BackButton onClick={handleBack} />
      </div>

      <h1 className={s.title}>Cart</h1>

      {isEmpty ? (
        <p className={s.emptyMessage}>Your cart is empty</p>
      ) : (
        <div className={s.content}>
          <div className={s.list}>
            <CartList items={items} />
          </div>

          <div className={s.summary}>
            <CartSummary />
          </div>
        </div>
      )}
    </Container>
  );
};
