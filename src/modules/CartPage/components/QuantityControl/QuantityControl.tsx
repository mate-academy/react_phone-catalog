import s from './QuantityControl.module.scss';

interface QuantityControlProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export const QuantityControl = ({
  quantity,
  onIncrement,
  onDecrement,
}: QuantityControlProps) => {
  return (
    <div className={s.quantityControl}>
      <button
        className={s.button}
        type="button"
        disabled={quantity <= 1}
        onClick={onDecrement}
        aria-label="Decrease quantity"
      >
        <svg className={s.icon} aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}img/sprite.svg#icon-minus`} />
        </svg>
      </button>

      <span className={s.quantity}>{quantity}</span>

      <button
        className={s.button}
        type="button"
        onClick={onIncrement}
        aria-label="Increase quantity"
      >
        <svg className={s.icon} aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}img/sprite.svg#icon-plus`} />
        </svg>
      </button>
    </div>
  );
};
