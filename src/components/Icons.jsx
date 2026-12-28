// Hand-cut monochrome icon set. 24px grid, 1.5px stroke, square caps.
const Svg = ({ children, size = 20, className = '', strokeWidth = 1.5, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
    focusable="false"
    className={className}
    {...props}
  >
    {children}
  </svg>
);

export const Play = (p) => (
  <Svg {...p}>
    <path d="M8 4.6 19.2 12 8 19.4Z" fill="currentColor" stroke="none" />
  </Svg>
);

export const Pause = (p) => (
  <Svg {...p}>
    <rect x="6.5" y="5" width="4" height="14" fill="currentColor" stroke="none" />
    <rect x="13.5" y="5" width="4" height="14" fill="currentColor" stroke="none" />
  </Svg>
);

export const Next = (p) => (
  <Svg {...p}>
    <path d="M5 5.2 14.2 12 5 18.8Z" fill="currentColor" stroke="none" />
    <path d="M18 5v14" strokeWidth="2" />
  </Svg>
);

export const Prev = (p) => (
  <Svg {...p}>
    <path d="M19 5.2 9.8 12 19 18.8Z" fill="currentColor" stroke="none" />
    <path d="M6 5v14" strokeWidth="2" />
  </Svg>
);

export const Volume = (p) => (
  <Svg {...p}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    <path d="M15.5 9.2a4 4 0 0 1 0 5.6" />
    <path d="M18.2 6.6a8 8 0 0 1 0 10.8" />
  </Svg>
);

export const VolumeX = (p) => (
  <Svg {...p}>
    <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
    <path d="m16 9.5 5 5" />
    <path d="m21 9.5-5 5" />
  </Svg>
);

export const Close = (p) => (
  <Svg {...p}>
    <path d="M5.5 5.5l13 13" />
    <path d="m18.5 5.5-13 13" />
  </Svg>
);

export const ArrowRight = (p) => (
  <Svg {...p}>
    <path d="M4 12h15" />
    <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
  </Svg>
);

export const ArrowLeft = (p) => (
  <Svg {...p}>
    <path d="M20 12H5" />
    <path d="M10.5 6.5 5 12l5.5 5.5" />
  </Svg>
);

export const ArrowUpRight = (p) => (
  <Svg {...p}>
    <path d="M6.5 17.5 17.5 6.5" />
    <path d="M8 6.5h9.5V16" />
  </Svg>
);

export const ArrowDown = (p) => (
  <Svg {...p}>
    <path d="M12 4v15" />
    <path d="m6.5 13.5 5.5 5.5 5.5-5.5" />
  </Svg>
);

export const Menu = (p) => (
  <Svg {...p}>
    <path d="M4 8.5h16" />
    <path d="M9 15.5h11" />
  </Svg>
);

export const Mail = (p) => (
  <Svg {...p}>
    <rect x="3" y="5.5" width="18" height="13" />
    <path d="m3.4 6.4 8.6 7 8.6-7" />
  </Svg>
);

export const Instagram = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </Svg>
);

export const XMark = (p) => (
  <Svg {...p}>
    <path d="M4.5 4.5 19.5 19.5" />
    <path d="m19.5 4.5-15 15" />
  </Svg>
);
