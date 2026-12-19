import { ChevronDown } from '../Icons';
import styles from './Select.module.scss';

type Option = { value: string; label: string };

type Props = {
  id: string;
  label: string;
  value: string;
  options: Option[];
  width?: number;
  onChange: (value: string) => void;
};

export const Select = ({
  id,
  label,
  value,
  options,
  width,
  onChange,
}: Props) => (
  <div className={styles.field} style={{ maxWidth: width }}>
    <label htmlFor={id} className={styles.label}>
      {label}
    </label>

    <div className={styles.control}>
      <select
        id={id}
        className={styles.select}
        value={value}
        onChange={event => onChange(event.target.value)}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className={styles.icon} />
    </div>
  </div>
);
