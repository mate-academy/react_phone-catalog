import classNames from 'classnames';
import { ChevronLeft, ChevronRight } from '../Icons';
import styles from './SliderButton.module.scss';

type Props = {
  direction: 'left' | 'right';
  disabled?: boolean;
  fill?: boolean;
  label?: string;
  onClick?: () => void;
};

export const SliderButton = ({
  direction,
  disabled,
  fill,
  label,
  onClick,
}: Props) => (
  <button
    type="button"
    className={classNames(styles.button, { [styles.fill]: fill })}
    disabled={disabled}
    aria-label={label ?? (direction === 'left' ? 'Previous' : 'Next')}
    onClick={onClick}
  >
    {direction === 'left' ? <ChevronLeft /> : <ChevronRight />}
  </button>
);
