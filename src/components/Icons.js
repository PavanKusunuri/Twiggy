const Icon = ({ children, size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const SearchIcon = () => (
  <Icon>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </Icon>
);

export const UserIcon = () => (
  <Icon>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
  </Icon>
);

export const CartIcon = () => (
  <Icon>
    <path d="M3 4h2l2.5 11h11L21 7H6" />
    <circle cx="9" cy="20" r="1" />
    <circle cx="17" cy="20" r="1" />
  </Icon>
);

export const PinIcon = () => (
  <Icon size={16}>
    <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Icon>
);

export const RatingStar = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" aria-label="Rating">
    <circle cx="10" cy="10" r="10" fill="#1ba672" />
    <path
      fill="#fff"
      d="m10 4 1.7 3.9 4.3.4-3.2 2.8 1 4.2L10 13.1l-3.8 2.2 1-4.2L4 8.3l4.3-.4Z"
    />
  </svg>
);

export const Logo = () => (
  <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="12" fill="#ff5200" />
    <path
      d="M12 31c3-7 8-13 17-19"
      stroke="#fff"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />
    <path d="M20 20c-7 1-10-3-10-9 7-1 11 3 10 9Z" fill="#fff" />
    <path d="M23 18c0-6 3-9 9-9 0 7-3 10-9 9Z" fill="#fff" />
  </svg>
);
