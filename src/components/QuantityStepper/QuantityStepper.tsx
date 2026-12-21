import { MAX_QUANTITY } from '../../contexts/cartLogic';
import { Icon } from '../Icon';
import styles from './QuantityStepper.module.scss';

interface QuantityStepperProps {
  value: number;
  label: string;
  onChange: (value: number) => void;
}

export const QuantityStepper = ({
  value,
  label,
  onChange,
}: QuantityStepperProps) => (
  <div
    className={styles.stepper}
    role="group"
    aria-label={`Quantity of ${label}`}
  >
    <button
      type="button"
      onClick={() => onChange(value - 1)}
      disabled={value <= 1}
      aria-label={`Decrease quantity of ${label}`}
    >
      <Icon name="minus" size={14} />
    </button>
    <output aria-live="polite">{value}</output>
    <button
      type="button"
      onClick={() => onChange(value + 1)}
      disabled={value >= MAX_QUANTITY}
      aria-label={`Increase quantity of ${label}`}
    >
      <Icon name="plus" size={14} />
    </button>
  </div>
);
