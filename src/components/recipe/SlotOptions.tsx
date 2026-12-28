import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { EffectId } from '../../data/effects';
import type { IngredientId } from '../../data/ingredients';
import { getPossibleEffects, groupByEffect } from '../../domain/effectOutcome';
import { type GameSlot, getVisibleOptions } from '../../domain/gameRecipes';
import { useListFormat } from '../../i18n/useListFormat';
import { useNames } from '../../i18n/useNames';
import { EffectIcon } from '../icons/EffectIcon';
import { TextButton } from '../ui/TextButton';
import styles from './SlotOptions.module.css';

/** Longer lists start closed, behind a button. */
const MAX_OPTIONS_ALWAYS_SHOWN = 3;

/** The ingredients that fit in a slot, when its label alone does not say it. */
export function SlotOptions({ slot }: { slot: GameSlot }) {
  const { t } = useTranslation('recipeCard');

  if (slot.options[0] === 'monster-part') {
    return <OptionGroup text={t('monsterPartExamples')} />;
  }
  if (slot.narrowed) {
    return <NarrowedOptions slot={slot} />;
  }
  if (slot.kind === 'category') {
    return slot.options.length > MAX_OPTIONS_ALWAYS_SHOWN ? (
      <CollapsibleOptions options={slot.options} />
    ) : (
      <OptionsByEffect options={slot.options} />
    );
  }

  // The label already names these ingredients, so they are repeated only to tell effects apart.
  const effectsDiffer = getPossibleEffects(slot).length > 1;
  return effectsDiffer ? <OptionsByEffect options={slot.options} /> : null;
}

function CollapsibleOptions({ options }: { options: readonly IngredientId[] }) {
  const { t } = useTranslation('recipeCard');
  const [isOpen, setIsOpen] = useState(false);
  const listId = useId();

  return (
    <div className={styles.collapsible}>
      <div id={listId}>{isOpen && <OptionsByEffect options={options} />}</div>
      <TextButton
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
      >
        {isOpen ? t('hideOptions') : t('showOptions', { count: options.length })}
      </TextButton>
    </div>
  );
}

function OptionsByEffect({ options }: { options: readonly IngredientId[] }) {
  const { t } = useTranslation(['recipeCard', 'effects']);
  const names = useNames();
  const { list } = useListFormat();
  const groups = groupByEffect(options);

  return groups.map(({ effect, ingredients }) => {
    const title = effect ? t(`effects:${effect}.description`) : t('recipeCard:noEffect');

    return (
      <OptionGroup
        key={title}
        effect={effect}
        title={groups.length > 1 ? title : undefined}
        text={list(ingredients.map(names.ingredient))}
      />
    );
  });
}

/** With the effect filter on, only the ingredients that lead to the chosen effect. */
function NarrowedOptions({ slot }: { slot: GameSlot }) {
  const { t } = useTranslation('recipeCard');
  const names = useNames();
  const { list } = useListFormat();
  const isNamedByLabel = slot.kind !== 'category' || getVisibleOptions(slot).length === 1;

  if (!slot.narrowed || isNamedByLabel) {
    return null;
  }

  const { withEffect, neutral } = slot.narrowed;
  if (slot.differentKinds === 1) {
    return <OptionGroup text={list(getVisibleOptions(slot).map(names.ingredient))} />;
  }
  return (
    <>
      {withEffect.length > 0 && (
        <OptionGroup title={t('withEffect')} text={list(withEffect.map(names.ingredient))} />
      )}
      {neutral.length > 0 && (
        <OptionGroup title={t('neutral')} text={list(neutral.map(names.ingredient))} />
      )}
    </>
  );
}

interface OptionGroupProps {
  title?: string;
  /** Shows the effect icon beside the title. */
  effect?: EffectId;
  text: string;
}

function OptionGroup({ title, effect, text }: OptionGroupProps) {
  const { t } = useTranslation('recipeCard');

  return (
    <p className={styles.group}>
      {title && (
        <strong className={styles.title}>
          {effect && <EffectIcon className={styles.icon} effect={effect} size={16} />}
          {t('optionGroup', { title })}{' '}
        </strong>
      )}
      {text}
    </p>
  );
}
