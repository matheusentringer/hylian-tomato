import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IngredientIcon } from '../../components/icons/IngredientIcon';
import { SearchField } from '../../components/ui/SearchField';
import type { GameId } from '../../data/games';
import type { IngredientId } from '../../data/ingredients';
import { getGameIngredients } from '../../domain/gameRecipes';
import { searchIngredientGroups } from '../../domain/search';
import { useNames } from '../../i18n/useNames';
import styles from './IngredientPicker.module.css';

interface IngredientPickerProps {
  game: GameId;
  selected: IngredientId;
  onSelect: (ingredient: IngredientId) => void;
}

export function IngredientPicker({ game, selected, onSelect }: IngredientPickerProps) {
  const { t } = useTranslation('guide');
  const names = useNames();
  const [query, setQuery] = useState('');
  const searchId = useId();
  const groups = searchIngredientGroups(getGameIngredients(game), query, names);

  return (
    <section className={styles.picker} aria-label={t('chooseIngredient')}>
      <div className={styles.search}>
        <h2 className={styles.title}>
          <label htmlFor={searchId}>{t('chooseIngredient')}</label>
        </h2>
        <SearchField
          id={searchId}
          value={query}
          placeholder={t('ingredientSearchPlaceholder')}
          onChange={setQuery}
        />
      </div>

      <div className={styles.list}>
        {groups.map((group) => (
          <div key={group.id} className={styles.group}>
            <h3 className={styles.groupName}>{names.ingredientGroup(group.id)}</h3>
            {group.ingredients.map((ingredient) => (
              <button
                key={ingredient}
                type="button"
                className={styles.ingredient}
                aria-pressed={ingredient === selected}
                onClick={() => onSelect(ingredient)}
              >
                <IngredientIcon ingredient={ingredient} size={36} />
                {names.ingredient(ingredient)}
              </button>
            ))}
          </div>
        ))}
        {groups.length === 0 && <p className={styles.empty}>{t('noIngredientFound')}</p>}
      </div>
    </section>
  );
}
