import { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const HEART =
  'M8 13.5S2 10 2 5.9C2 4 3.4 2.8 5 2.8c1.2 0 2.3.7 3 1.8.7-1.1 ' +
  '1.8-1.8 3-1.8 1.6 0 3 1.2 3 3.1C14 10 8 13.5 8 13.5Z';

const base = (props: IconProps) => ({
  width: 16,
  height: 16,
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...props,
});

export const ChevronRight = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
);

export const ChevronLeft = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M10 3.5 5.5 8l4.5 4.5" />
  </svg>
);

export const ChevronDown = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M3.5 6 8 10.5 12.5 6" />
  </svg>
);

export const ChevronUp = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M3.5 10 8 5.5l4.5 4.5" />
  </svg>
);

export const HomeIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M2.5 7 8 2.5 13.5 7v6.5h-3.5V9.5H6v4H2.5z" />
  </svg>
);

export const HeartIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d={HEART} />
  </svg>
);

export const HeartFilledIcon = (props: IconProps) => (
  <svg {...base(props)} fill="currentColor">
    <path d={HEART} />
  </svg>
);

export const BagIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M3 5h10l.5 8.5h-11z" />
    <path d="M5.5 5V4a2.5 2.5 0 0 1 5 0v1" />
  </svg>
);

export const PlusIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M8 3v10M3 8h10" />
  </svg>
);

export const MinusIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M3 8h10" />
  </svg>
);

export const CloseIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m3.5 3.5 9 9m0-9-9 9" />
  </svg>
);

export const MenuIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M2.5 4h11M2.5 8h11M2.5 12h11" />
  </svg>
);
