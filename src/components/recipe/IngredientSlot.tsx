import { useTranslation } from 'react-i18next';
import type { IngredientId } from '../../data/ingredients';
import { type GameSlot, getVisibleOptions } from '../../domain/gameRecipes';
import { accepts } from '../../domain/ingredientFilter';
import { useNames } from '../../i18n/useNames';
import { categoryIcons } from '../icons/categoryIcons';
import { IngredientIcon } from '../icons/IngredientIcon';
import { LineIcon } from '../icons/LineIcon';
import { ingredientLinePaths } from '../icons/linePaths';
import styles from './IngredientSlot.module.css';
import { SlotOptions } from './SlotOptions';
import { useSlotLabel } from './useSlotLabel';

const ICON_SIZE = 40;

interface IngredientSlotProps {
  slot: GameSlot;
  selectedIngredient?: IngredientId;
}

export function IngredientSlot({ slot, selectedIngredient }: IngredientSlotProps) {
  const getSlotLabel = useSlotLabel();
  const isSelected = selectedIngredient !== undefined && accepts(slot, selectedIngredient);
  const className = [
    styles.slot,
    offersChoice(slot) && styles.withChoice,
    isSelected && styles.selected,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={className}>
      <span className={styles.icon}>
        <SlotIcon slot={slot} />
      </span>
      <div className={styles.heading}>
        <p className={styles.label}>{getSlotLabel(slot)}</p>
        {isSelected && <SelectedMatch slot={slot} ingredient={selectedIngredient} />}
      </div>
      <div className={styles.options}>
        <SlotOptions slot={slot} />
      </div>
    </li>
  );
}

function SlotIcon({ slot }: { slot: GameSlot }) {
  const [firstOption] = getVisibleOptions(slot);
  const showsCategory = slot.kind === 'category' && !slot.narrowed;
  const ingredient = showsCategory ? categoryIcons[slot.category] : firstOption;

  if (!ingredient) {
    return <LineIcon path={ingredientLinePaths.unknown} size={ICON_SIZE} />;
  }
  return <IngredientIcon ingredient={ingredient} size={ICON_SIZE} />;
}

/** Explains why the slot is highlighted when its label does not name the selected ingredient. */
function SelectedMatch({ slot, ingredient }: { slot: GameSlot; ingredient: IngredientId }) {
  const { t } = useTranslation('recipeCard');
  const names = useNames();
  const isHiddenByEffectFilter = !getVisibleOptions(slot).includes(ingredient);

  if (isHiddenByEffectFilter) {
    return (
      <p className={styles.match}>
        {t('canBeAdded', { ingredient: names.ingredient(ingredient) })}
      </p>
    );
  }
  if (!offersChoice(slot) || ingredient === 'monster-part') {
    return null;
  }
  return (
    <p className={styles.match}>{t('fitsHere', { ingredient: names.ingredient(ingredient) })}</p>
  );
}

/** Whether the player picks what goes in the slot. "Any monster part" is always a choice. */
function offersChoice(slot: GameSlot): boolean {
  const visibleOptions = getVisibleOptions(slot);
  return visibleOptions.length > 1 || visibleOptions[0] === 'monster-part';
}
