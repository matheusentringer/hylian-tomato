interface LogoProps {
  size: number;
}

/** Three tomatoes on a vine. Decorative: the site name is always written beside it. */
export function Logo({ size }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <g stroke="var(--color-tomato)">
        <ellipse cx="4.6" cy="13.6" rx="3.5" ry="3.1" />
        <ellipse cx="12" cy="19.2" rx="4" ry="3.5" />
        <ellipse cx="19.4" cy="13.6" rx="3.5" ry="3.1" />
      </g>
      <g stroke="var(--color-leaf)">
        {/* Central stem, then the curved stem that holds the side tomatoes */}
        <path d="M12 1.5V15.3" />
        <path d="M4.6 10.2C4.6 6.5 8 4.5 12 4.5s7.4 2 7.4 5.7" />
        {/* Two leaves on each tomato */}
        <path
          strokeWidth="1.5"
          d="M2.6 9.2l2 1.3 2-1.3M9.6 14.2l2.4 1.5 2.4-1.5M17.4 9.2l2 1.3 2-1.3"
        />
      </g>
    </svg>
  );
}
