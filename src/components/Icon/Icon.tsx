import type { SVGProps } from 'react';

export type IconName =
  | 'bag'
  | 'heart'
  | 'heart-fill'
  | 'search'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-down'
  | 'close'
  | 'plus'
  | 'minus'
  | 'check'
  | 'menu'
  | 'trash'
  | 'truck'
  | 'shield'
  | 'refresh'
  | 'sparkle'
  | 'home'
  | 'lock'
  | 'arrow-up'
  | 'sun'
  | 'moon';

const paths: Record<IconName, string> = {
  bag: 'M5 8h14l-1 12H6L5 8Zm4 0V7a3 3 0 0 1 6 0v1',
  heart: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  'heart-fill':
    'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  search: 'm20 20-4.2-4.2M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z',
  'chevron-left': 'm15 5-7 7 7 7',
  'chevron-right': 'm9 5 7 7-7 7',
  'chevron-down': 'm5 9 7 7 7-7',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  menu: 'M4 8h16M4 16h16',
  trash: 'M5 7h14M10 7V5h4v2m-6 0 .8 12h6.4L16 7M10.5 11v5M13.5 11v5',
  truck: 'M3 6h11v10H3V6Zm11 4h4l3 3v3h-7m-9 0a2 2 0 1 0 4 0m8 0a2 2 0 1 0 4 0',
  shield: 'M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4',
  refresh:
    'M20 11a8 8 0 0 0-14-4L4 9m0-5v5h5M4 13a8 8 0 0 0 14 4l2-2m0 5v-5h-5',
  sparkle:
    'M12 3v4m0 10v4M3 12h4m10 0h4m-12.5-6.5 2 2m7 7 2 2m0-11-2 2m-7 7-2 2',
  home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z',
  lock: 'M6 11h12v9H6v-9Zm3 0V8a3 3 0 0 1 6 0v3',
  'arrow-up': 'M12 19V5m-6 6 6-6 6 6',
  sun:
    'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0-13v2m0 14v2M3 12h2m14 0h2' +
    'M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4',
  moon: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z',
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
  size?: number;
}

export const Icon = ({ name, size = 20, ...rest }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={name === 'heart-fill' ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    <path d={paths[name]} />
  </svg>
);
