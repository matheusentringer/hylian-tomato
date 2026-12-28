interface LineIconProps {
  path: string;
  size: number;
  strokeWidth?: number;
  className?: string;
}

/** A line drawing in the current text color. Decorative: the text beside it says the same. */
export function LineIcon({ path, size, strokeWidth = 1.5, className }: LineIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
