import { useTranslation } from 'react-i18next';
import { type GameId, gameIds } from '../../data/games';
import styles from './GameSwitch.module.css';

interface GameSwitchProps {
  game: GameId;
  onChange: (game: GameId) => void;
}

export function GameSwitch({ game, onChange }: GameSwitchProps) {
  const { t } = useTranslation('guide');

  return (
    <fieldset className={styles.switch} aria-label={t('chooseGame')}>
      {gameIds.map((id) => (
        <button
          key={id}
          type="button"
          className={styles.game}
          aria-pressed={id === game}
          onClick={() => onChange(id)}
        >
          {t(`games.${id}`)}
        </button>
      ))}
    </fieldset>
  );
}
