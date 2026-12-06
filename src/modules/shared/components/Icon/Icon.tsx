/* eslint-disable max-len */
import React from 'react';
import classNames from 'classnames';
import styles from './Icon.module.scss';

const PATHS = {
  heart: (
    <path
      d="M13.9 3.06a3.67 3.67 0 0 0-5.19 0L8 3.77l-.71-.71a3.67 3.67 0 0 0-5.19 5.19L8 14.15l5.9-5.9a3.67 3.67 0 0 0 0-5.19Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinejoin="round"
    />
  ),
  heartFilled: (
    <path
      d="M13.9 3.06a3.67 3.67 0 0 0-5.19 0L8 3.77l-.71-.71a3.67 3.67 0 0 0-5.19 5.19L8 14.15l5.9-5.9a3.67 3.67 0 0 0 0-5.19Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinejoin="round"
    />
  ),
  cart: (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 1.33 2 4v9.33a1.33 1.33 0 0 0 1.33 1.34h9.34A1.33 1.33 0 0 0 14 13.33V4l-2-2.67H4Z" />
      <path d="M2 4h12M10.67 6.67a2.67 2.67 0 0 1-5.34 0" />
    </g>
  ),
  search: (
    <g fill="none" stroke="currentColor" strokeWidth="1.33">
      <circle cx="7.33" cy="7.33" r="4.67" />
      <path d="m14 14-3.33-3.33" strokeLinecap="round" />
    </g>
  ),
  menu: (
    <path
      d="M2 4h12M2 8h12M2 12h12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
    />
  ),
  close: (
    <path
      d="m12 4-8 8M4 4l8 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
    />
  ),
  arrowLeft: (
    <path
      d="m10 12-4-4 4-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  arrowRight: (
    <path
      d="m6 4 4 4-4 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  arrowUp: (
    <path
      d="m4 10 4-4 4 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  arrowDown: (
    <path
      d="m4 6 4 4 4-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  home: (
    <path
      d="M2 6 8 1.33 14 6v7.33a1.33 1.33 0 0 1-1.33 1.34H3.33A1.33 1.33 0 0 1 2 13.33V6Zm4 8.67V8h4v6.67"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  plus: (
    <path
      d="M8 3.33v9.34M3.33 8h9.34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
    />
  ),
  minus: (
    <path
      d="M3.33 8h9.34"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
    />
  ),
  sun: (
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
    >
      <circle cx="8" cy="8" r="2.67" />
      <path d="M8 .67V2M8 14v1.33M2.81 2.81l.95.95M12.24 12.24l.95.95M.67 8H2M14 8h1.33M2.81 13.19l.95-.95M12.24 3.76l.95-.95" />
    </g>
  ),
  moon: (
    <path
      d="M14 8.53A6 6 0 1 1 7.47 2 4.67 4.67 0 0 0 14 8.53Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
};

export type IconName = keyof typeof PATHS;

type Props = {
  name: IconName;
  className?: string;
};

export const Icon: React.FC<Props> = ({ name, className }) => (
  <svg
    className={classNames(styles.icon, className)}
    viewBox="0 0 16 16"
    aria-hidden="true"
    focusable="false"
  >
    {PATHS[name]}
  </svg>
);
