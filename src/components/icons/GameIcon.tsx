import { LineIcon } from './LineIcon';

interface GameIconProps {
  /** Image from the game. Without it, the line drawing is shown. */
  imageUrl: string | undefined;
  linePath: string;
  size: number;
  strokeWidth?: number;
  className?: string;
}

export function GameIcon({ imageUrl, linePath, size, strokeWidth, className }: GameIconProps) {
  if (imageUrl) {
    return (
      <img className={className} src={imageUrl} alt="" width={size} height={size} loading="lazy" />
    );
  }
  return <LineIcon className={className} path={linePath} size={size} strokeWidth={strokeWidth} />;
}
