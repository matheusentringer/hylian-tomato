import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SearchField } from '../../components/ui/SearchField';
import type { GameId } from '../../data/games';
import type { IngredientId } from '../../data/ingredients';
import { getGameIngredients } from '../../domain/gameRecipes';
import { searchIngredientGroups } from '../../domain/search';
import { useNames } from '../../i18n/useNames';
import { IngredientList } from './IngredientList';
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

      {groups.length > 0 ? (
        <IngredientList groups={groups} selected={selected} onSelect={onSelect} />
      ) : (
        <p className={styles.empty}>{t('noIngredientFound')}</p>
      )}
    </section>
  );
}
