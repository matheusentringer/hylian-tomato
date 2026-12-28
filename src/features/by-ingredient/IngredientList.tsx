import { type KeyboardEvent, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IngredientIcon } from '../../components/icons/IngredientIcon';
import type { IngredientId } from '../../data/ingredients';
import type { searchIngredientGroups } from '../../domain/search';
import { useNames } from '../../i18n/useNames';
import styles from './IngredientList.module.css';

interface IngredientListProps {
  groups: ReturnType<typeof searchIngredientGroups>;
  selected: IngredientId;
  onSelect: (ingredient: IngredientId) => void;
}

/**
 * Tab enters and leaves the list in a single step, instead of stopping at a hundred ingredients.
 * Inside it, the arrow keys move between them.
 */
export function IngredientList({ groups, selected, onSelect }: IngredientListProps) {
  const { t } = useTranslation('guide');
  const names = useNames();
  const listId = useId();
  const [lastFocused, setLastFocused] = useState(selected);

  const ingredients = groups.flatMap((group) => group.ingredients);
  const tabStop =
    [lastFocused, selected].find((ingredient) => ingredients.includes(ingredient)) ??
    ingredients[0];

  return (
    <div
      className={styles.list}
      role="listbox"
      aria-label={t('chooseIngredient')}
      onKeyDown={moveFocus}
    >
      {groups.map((group) => {
        const nameId = `${listId}-${group.id}`;
        return (
          // biome-ignore lint/a11y/useSemanticElements: a fieldset is not allowed in a listbox
          <div key={group.id} className={styles.group} role="group" aria-labelledby={nameId}>
            <div id={nameId} className={styles.groupName} role="presentation">
              {names.ingredientGroup(group.id)}
            </div>
            {group.ingredients.map((ingredient) => (
              <button
                key={ingredient}
                type="button"
                role="option"
                className={styles.ingredient}
                aria-selected={ingredient === selected}
                tabIndex={ingredient === tabStop ? 0 : -1}
                onFocus={() => setLastFocused(ingredient)}
                onClick={() => onSelect(ingredient)}
              >
                <IngredientIcon ingredient={ingredient} size={36} />
                {names.ingredient(ingredient)}
              </button>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function moveFocus(event: KeyboardEvent<HTMLElement>) {
  const options = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="option"]')];
  const current = options.indexOf(document.activeElement as HTMLElement);
  const targets: Record<string, number> = {
    ArrowDown: Math.min(current + 1, options.length - 1),
    ArrowUp: Math.max(current - 1, 0),
    Home: 0,
    End: options.length - 1,
  };
  const target = targets[event.key];

  if (target !== undefined) {
    event.preventDefault();
    options[target]?.focus();
  }
}
