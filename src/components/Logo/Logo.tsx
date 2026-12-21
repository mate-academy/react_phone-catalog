interface LogoMarkProps {
  size?: number;
  className?: string;
}

/** Blue / yellow diagonal tile with a phone outline: the brand mark. */
export const LogoMark = ({ size = 24, className }: LogoMarkProps) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 64 64"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="logo-blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5a3df0" />
        <stop offset="1" stopColor="#4219d0" />
      </linearGradient>
      <linearGradient id="logo-yellow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffd266" />
        <stop offset="1" stopColor="#f4ba47" />
      </linearGradient>
      <clipPath id="logo-clip">
        <rect width="64" height="64" rx="16" />
      </clipPath>
    </defs>
    <g clipPath="url(#logo-clip)">
      <rect width="64" height="64" fill="url(#logo-blue)" />
      <path d="M64 8v56H8z" fill="url(#logo-yellow)" />
    </g>
    <rect
      x="22"
      y="13"
      width="20"
      height="38"
      rx="5.5"
      fill="none"
      stroke="#fff"
      strokeWidth="3.5"
    />
    <rect x="28" y="17.5" width="8" height="2.5" rx="1.25" fill="#fff" />
  </svg>
);
