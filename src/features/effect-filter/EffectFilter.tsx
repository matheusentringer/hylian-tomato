import { type CSSProperties, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { EffectIcon } from '../../components/icons/EffectIcon';
import { getEffectIconUrl } from '../../components/icons/gameIcons';
import { TextButton } from '../../components/ui/TextButton';
import type { EffectId } from '../../data/effects';
import styles from './EffectFilter.module.css';

interface EffectFilterProps {
  effects: readonly EffectId[];
  value: EffectId | undefined;
  onChange: (effect: EffectId | undefined) => void;
}

export function EffectFilter({ effects, value, onChange }: EffectFilterProps) {
  const { t } = useTranslation(['guide', 'effects']);
  const select = useRef<HTMLSelectElement>(null);

  const clear = () => {
    onChange(undefined);
    // The button is about to disappear, and the focus would be lost with it.
    select.current?.focus();
  };

  return (
    <div className={styles.filter}>
      <div className={styles.field}>
        <select
          ref={select}
          aria-label={t('guide:effect')}
          className={`${styles.select} ${value ? styles.active : ''}`}
          value={value ?? ''}
          onChange={(event) => onChange(effects.find((effect) => effect === event.target.value))}
        >
          <option value="">{t('guide:allEffects')}</option>
          {effects.map((effect) => (
            <option key={effect} value={effect} style={getOptionStyle(effect)}>
              {t(`effects:${effect}.label`)}
            </option>
          ))}
        </select>
        {value && <EffectIcon className={styles.icon} effect={value} size={26} />}
      </div>
      {value && (
        <>
          <TextButton onClick={clear}>{t('guide:clearEffect')}</TextButton>
          <p className={styles.hint}>{t('guide:effectFilterHint')}</p>
        </>
      )}
    </div>
  );
}

/** An option can only contain text, so its icon is drawn by the style sheet. */
function getOptionStyle(effect: EffectId): CSSProperties {
  const iconUrl = getEffectIconUrl(effect);
  return { '--option-icon': iconUrl ? `url("${iconUrl}")` : 'none' } as CSSProperties;
}
