import React from 'react';
import { NavLink } from 'react-router-dom';
import classNames from 'classnames';
import { Icon, IconName } from '../Icon';
import styles from './IconLink.module.scss';

type Props = {
  to: string;
  icon: IconName;
  label: string;
  count?: number;
  className?: string;
};

export const IconLink: React.FC<Props> = ({
  to,
  icon,
  label,
  count = 0,
  className,
}) => (
  <NavLink
    to={to}
    aria-label={label}
    className={({ isActive }) =>
      classNames(styles.link, className, { [styles.active]: isActive })
    }
  >
    <span className={styles.iconWrapper}>
      <Icon name={icon} />
      {count > 0 && <span className={styles.badge}>{count}</span>}
    </span>
  </NavLink>
);
