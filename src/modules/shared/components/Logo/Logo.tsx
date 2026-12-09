import React from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';
import styles from './Logo.module.scss';

type Props = {
  className?: string;
};

export const Logo: React.FC<Props> = ({ className }) => (
  <Link
    to="/"
    className={classNames(styles.logo, className)}
    aria-label="Nice Gadgets home page"
  >
    <span className={styles.line}>
      Nice
      <span className={styles.hand} aria-hidden="true">
        👌
      </span>
    </span>
    <span className={styles.line}>Gadgets</span>
  </Link>
);
