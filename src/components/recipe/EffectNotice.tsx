import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { type EffectOutcome, getFixedEffect } from '../../domain/effectOutcome';
import type { GameSlot } from '../../domain/gameRecipes';
import { useListFormat } from '../../i18n/useListFormat';
import { useNames } from '../../i18n/useNames';
import { LineIcon } from '../icons/LineIcon';
import { effectLinePath, warningLinePath } from '../icons/linePaths';
import styles from './EffectNotice.module.css';
import { useSlotLabel } from './useSlotLabel';

/** Tells which effect the dish gives, or why it may have none. */
export function EffectNotice({ outcome }: { outcome: EffectOutcome }) {
  const { t } = useTranslation(['recipeCard', 'effects']);
  const names = useNames();
  const { list, listWithAnd } = useListFormat();
  const describeCause = useCauseDescription();

  switch (outcome.kind) {
    case 'notGuaranteed':
      return null;

    case 'guaranteed':
      return (
        <Notice tone="guaranteed" iconPath={effectLinePath}>
          <p className={styles.caption}>{t('recipeCard:effect')}</p>
          <p className={styles.effect}>{t(`effects:${outcome.effect}.label`)}</p>
        </Notice>
      );

    case 'cancelable':
      return (
        <Notice tone="warning" iconPath={warningLinePath}>
          <p className={styles.title}>{t('recipeCard:cancelableTitle')}</p>
          <p className={styles.explanation}>
            {t('recipeCard:cancelableText', {
              cause: describeCause(outcome.source),
              keepers: list(outcome.keepers.map(names.ingredient)),
            })}
          </p>
        </Notice>
      );

    case 'alwaysCanceled': {
      const causes = outcome.sources.map(describeCause);

      return (
        <Notice tone="warning" iconPath={warningLinePath}>
          <p className={styles.title}>{t('recipeCard:alwaysCanceledTitle')}</p>
          <p className={styles.explanation}>
            {causes.length === 1
              ? t('recipeCard:alwaysCanceledByOptions', { cause: causes[0] })
              : t('recipeCard:alwaysCanceledByIngredients', { causes: listWithAnd(causes) })}
          </p>
        </Notice>
      );
    }
  }
}

/** Describes a slot that always brings an effect, as in: Hydromelon gives "Heat resistance". */
function useCauseDescription() {
  const { t } = useTranslation(['recipeCard', 'effects']);
  const getSlotLabel = useSlotLabel();

  return (source: GameSlot): string => {
    const effect = getFixedEffect(source);
    const ingredient = getSlotLabel(source);

    return effect
      ? t('recipeCard:ingredientGivesEffect', {
          ingredient,
          effect: t(`effects:${effect}.description`),
        })
      : ingredient;
  };
}

interface NoticeProps {
  tone: 'guaranteed' | 'warning';
  iconPath: string;
  children: ReactNode;
}

function Notice({ tone, iconPath, children }: NoticeProps) {
  return (
    <div className={`${styles.notice} ${styles[tone]}`}>
      <LineIcon className={styles.icon} path={iconPath} size={26} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
