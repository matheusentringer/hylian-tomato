import { LineIcon } from './LineIcon';

interface GameIconProps {
  /** Image from the game. Without it, the line drawing is shown. */
  imageUrl: string | undefined;
  linePath: string;
  size: number;
  strokeWidth?: number;
}

export function GameIcon({ imageUrl, linePath, size, strokeWidth }: GameIconProps) {
  if (imageUrl) {
    return <img src={imageUrl} alt="" width={size} height={size} loading="lazy" />;
  }
  return <LineIcon path={linePath} size={size} strokeWidth={strokeWidth} />;
}
