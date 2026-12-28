import { useId } from 'react';
import { useTranslation } from 'react-i18next';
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
  const selectId = useId();

  return (
    <div className={styles.filter}>
      <label className={styles.label} htmlFor={selectId}>
        {t('guide:effect')}
      </label>
      <select
        id={selectId}
        className={`${styles.select} ${value ? styles.active : ''}`}
        value={value ?? ''}
        onChange={(event) => onChange(effects.find((effect) => effect === event.target.value))}
      >
        <option value="">{t('guide:allEffects')}</option>
        {effects.map((effect) => (
          <option key={effect} value={effect}>
            {t(`effects:${effect}.label`)}
          </option>
        ))}
      </select>
      {value && (
        <>
          <TextButton onClick={() => onChange(undefined)}>{t('guide:clearEffect')}</TextButton>
          <p className={styles.hint}>{t('guide:effectFilterHint')}</p>
        </>
      )}
    </div>
  );
}
