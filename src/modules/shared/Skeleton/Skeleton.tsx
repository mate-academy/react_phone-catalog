import classNames from 'classnames';
import styles from './Skeleton.module.scss';

interface Props {
  className?: string;
}

// A plain shimmering block: size it with `className`
export const Skeleton = ({ className }: Props) => (
  <div className={classNames(styles.skeleton, className)} aria-hidden="true" />
);
