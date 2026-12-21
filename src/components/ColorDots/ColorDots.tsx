import { getColorName, getColorValue } from '../../utils/colors';
import styles from './ColorDots.module.scss';

interface ColorDotsProps {
  colors: string[];
  max?: number;
}

export const ColorDots = ({ colors, max = 5 }: ColorDotsProps) => {
  if (colors.length < 2) {
    return null;
  }

  const visible = colors.slice(0, max);
  const rest = colors.length - visible.length;

  return (
    <ul
      className={styles.dots}
      aria-label={`${colors.length} colours available`}
    >
      {visible.map(color => (
        <li
          key={color}
          className={styles.dot}
          style={{ backgroundColor: getColorValue(color) }}
          title={getColorName(color)}
        />
      ))}
      {rest > 0 && <li className={styles.more}>+{rest}</li>}
    </ul>
  );
};
