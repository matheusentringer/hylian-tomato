import logoUrl from '../../assets/logo.svg';

/** Tomatoes on a vine. Decorative: the site name is always written beside it. */
export function Logo({ size }: { size: number }) {
  return <img src={logoUrl} alt="" width={size} height={size} />;
}
