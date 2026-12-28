import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import type { EffectId } from '../../data/effects';
import { type GameId, gameIds } from '../../data/games';
import type { IngredientId } from '../../data/ingredients';
import { filterByEffect, getAvailableEffects } from '../../domain/effectFilter';
import { getGameRecipes } from '../../domain/gameRecipes';
import { findRecipe } from '../../test/findRecipe';
import { RecipeCard } from './RecipeCard';

interface Options {
  game?: GameId;
  selectedIngredient?: IngredientId;
  chosenEffect?: EffectId;
}

function renderCard(recipeId: string, { game = 'totk', ...highlights }: Options = {}) {
  const { chosenEffect } = highlights;
  const recipes = getGameRecipes(game);
  const recipe = findRecipe(
    chosenEffect ? filterByEffect(recipes, chosenEffect) : recipes,
    recipeId,
  );

  return render(<RecipeCard recipe={recipe} game={game} {...highlights} />);
}

describe('banner', () => {
  test('shows the dish type and the cookbook number', () => {
    renderCard('vegetable-risotto');

    expect(screen.getByRole('heading', { name: 'Vegetable Risotto' })).toBeInTheDocument();
    expect(screen.getByText('Rice and curry')).toBeInTheDocument();
    expect(screen.getByText('No. 80')).toBeInTheDocument();
  });

  test('has no number in Breath of the Wild', () => {
    renderCard('vegetable-risotto', { game: 'botw' });

    expect(screen.queryByText('No. 80')).not.toBeInTheDocument();
  });
});

describe('ingredients', () => {
  test('long categories open and close, grouped by effect', () => {
    renderCard('fish-skewer');
    const button = screen.getByRole('button', { name: 'See all 15 options' });
    expect(button).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(button);
    expect(screen.getByText('Attack up:').parentElement).toHaveTextContent(
      'Attack up: Mighty Porgy, Mighty Carp',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Hide list' }));
    expect(screen.queryByText('Attack up:')).not.toBeInTheDocument();
  });

  test('short categories show their options right away', () => {
    renderCard('crab-stir-fry');

    expect(screen.getByText('Any crab')).toBeInTheDocument();
    expect(screen.getByText('Razorclaw Crab')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  test('alternatives and different kinds have their own labels', () => {
    renderCard('salt-grilled-meat');
    renderCard('copious-simmered-fruit');

    expect(screen.getByText('Raw Meat or Raw Bird Drumstick')).toBeInTheDocument();
    expect(screen.getByText('4 different kinds of fruit')).toBeInTheDocument();
  });

  test('failed dishes describe what goes in', () => {
    renderCard('rock-hard-food');

    expect(screen.getByText('Wood, ore or another inedible material')).toBeInTheDocument();
  });
});

describe('selected ingredient', () => {
  test('tells in which category it fits', () => {
    renderCard('fish-skewer', { selectedIngredient: 'mighty-carp' });

    expect(screen.getByText('Mighty Carp fits here')).toBeInTheDocument();
  });

  test('needs no explanation when the slot names it', () => {
    renderCard('steamed-tomatoes', { selectedIngredient: 'hylian-tomato' });

    expect(screen.queryByText(/fits here/)).not.toBeInTheDocument();
  });
});

describe('effect', () => {
  test('is shown when guaranteed', () => {
    renderCard('pepper-steak');

    expect(screen.getByText('Cold resistance (Spicy)')).toBeInTheDocument();
  });

  test('warns when a category can cancel it, listing what keeps it', () => {
    renderCard('glazed-mushrooms');

    expect(screen.getByText('Effect can be canceled')).toBeInTheDocument();
    expect(screen.getByText(/To keep it, use:/)).toHaveTextContent(
      'Courser Bee Honey gives "Restores stamina", but an ingredient with a different effect ' +
        'cancels both. To keep it, use: Hylian Shroom, Stamella Shroom, Skyshroom.',
    );
  });

  test('warns when every option of a category cancels it', () => {
    renderCard('seafood-paella-botw', { game: 'botw' });

    expect(screen.getByText('Effect always cancels out')).toBeInTheDocument();
    expect(screen.getByText(/^Hearty Blueshell Snail gives "Extra hearts", but/)).toBeVisible();
  });

  test('warns when the fixed ingredients cancel each other', () => {
    renderCard('noble-pursuit');

    expect(screen.getByText('Effect always cancels out')).toBeInTheDocument();
    expect(
      screen.getByText(
        /^Hydromelon gives "Heat resistance" and Voltfruit gives "Shock resistance"\./,
      ),
    ).toBeInTheDocument();
  });

  test('is not mentioned when it depends on the player', () => {
    renderCard('mushroom-skewer');

    expect(screen.queryByText(/^Effect/)).not.toBeInTheDocument();
  });
});

describe('effect filter', () => {
  test('replaces a category by its only useful ingredient', () => {
    renderCard('mushroom-skewer', { chosenEffect: 'mighty' });

    expect(screen.getByText('Razorshroom')).toBeInTheDocument();
    expect(screen.queryByText('Any mushroom')).not.toBeInTheDocument();
    expect(screen.getByText('Attack up (Mighty)')).toBeInTheDocument();
  });

  test('lists the ingredients of a category that give the effect', () => {
    renderCard('fish-and-mushroom-skewer', { chosenEffect: 'mighty' });

    expect(screen.getByText('Fish with this effect')).toBeInTheDocument();
    expect(screen.getByText('Mighty Porgy, Mighty Carp')).toBeInTheDocument();
    expect(screen.getByText(/^Only one ingredient needs to bring the effect/)).toBeInTheDocument();
  });

  test('lists neutral ingredients when none of the category gives the effect', () => {
    renderCard('fruit-and-mushroom-mix', { chosenEffect: 'swimSpeed' });

    expect(screen.getByText('Mushroom with no effect')).toBeInTheDocument();
    expect(screen.getByText('Hylian Shroom, Skyshroom')).toBeInTheDocument();
  });

  test('separates the effect from neutral ingredients that fill the rest', () => {
    renderCard('copious-simmered-fruit', { chosenEffect: 'mighty' });

    expect(screen.getByText('With the effect:').parentElement).toHaveTextContent('Mighty Bananas');
    expect(screen.getByText('Neutral, to fill the rest:').parentElement).toHaveTextContent('Apple');
  });

  test('tells when the selected ingredient can only be an extra', () => {
    renderCard('mushroom-skewer', { chosenEffect: 'mighty', selectedIngredient: 'hylian-shroom' });

    expect(screen.getByText('Hylian Shroom can be added without canceling')).toBeInTheDocument();
  });
});

test('shows the note of a recipe', () => {
  renderCard('fruitcake');

  expect(screen.getByText('The two fruits must be different.')).toBeInTheDocument();
});

test.each(gameIds)('every card of %s has all its texts, with any effect', (game) => {
  const recipes = getGameRecipes(game);
  const effects = [undefined, ...getAvailableEffects(recipes)];

  for (const effect of effects) {
    const visible = effect ? filterByEffect(recipes, effect) : recipes;
    const { container, unmount } = render(
      visible.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} game={game} chosenEffect={effect} />
      )),
    );

    // Missing texts would show up as their keys or as unfilled gaps.
    expect(container.textContent).not.toMatch(/\{\{|undefined|[a-z]:[a-z]|[a-z]\.[a-z]/);
    unmount();
  }
});
