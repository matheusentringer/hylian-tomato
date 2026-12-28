import { useTranslation } from 'react-i18next';
import { type GameSlot, getVisibleOptions } from '../../domain/gameRecipes';
import { useListFormat } from '../../i18n/useListFormat';
import { useNames } from '../../i18n/useNames';

/** What a slot asks for, such as "Rock Salt", "Any fish" or "Fish with this effect". */
export function useSlotLabel() {
  const { t } = useTranslation(['categories', 'recipeCard']);
  const names = useNames();
  const { listWithOr } = useListFormat();

  return (slot: GameSlot): string => {
    if (slot.kind === 'unlisted') {
      return names.unlistedIngredient(slot.unlisted);
    }

    const visibleOptions = getVisibleOptions(slot);
    const showsSpecificItems = slot.kind === 'ingredient' || visibleOptions.length === 1;
    if (showsSpecificItems) {
      return listWithOr(visibleOptions.map(names.ingredient));
    }
    if (slot.differentKinds > 1) {
      return t(`categories:${slot.category}.differentKinds` as 'categories:fruit.differentKinds', {
        count: slot.differentKinds,
      });
    }
    if (slot.narrowed) {
      const category = names.category(slot.category);
      const label =
        slot.narrowed.withEffect.length > 0
          ? t('recipeCard:categoryWithEffect', { category })
          : t('recipeCard:categoryWithoutEffect', { category });
      return capitalize(label);
    }
    return t(`categories:${slot.category}.any`);
  };
}

function capitalize(text: string): string {
  return text.charAt(0).toLocaleUpperCase() + text.slice(1);
}
