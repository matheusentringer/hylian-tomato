import type { EffectId } from '../../data/effects';
import { GameIcon } from './GameIcon';
import { getEffectIconUrl } from './gameIcons';
import { effectLinePath } from './linePaths';

interface EffectIconProps {
  effect: EffectId;
  size: number;
  className?: string;
}

export function EffectIcon({ effect, size, className }: EffectIconProps) {
  return (
    <GameIcon
      imageUrl={getEffectIconUrl(effect)}
      linePath={effectLinePath}
      size={size}
      className={className}
    />
  );
}
