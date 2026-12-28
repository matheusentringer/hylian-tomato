import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, test } from 'vitest';
import { App } from './App';

function openApp(search = '') {
  window.history.replaceState(null, '', `/${search}`);
  render(<App />);
}

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const pickIngredient = (name: string) => fireEvent.click(screen.getByRole('option', { name }));
const type = (label: string, text: string) =>
  fireEvent.change(screen.getByRole('searchbox', { name: label }), { target: { value: text } });
const chooseEffect = (effect: string) =>
  fireEvent.change(screen.getByRole('combobox', { name: 'Effect' }), { target: { value: effect } });
const getCards = () => screen.queryAllByRole('article');

describe('by ingredient', () => {
  beforeEach(() => openApp());

  test('starts with Hylian Tomato in Tears of the Kingdom', () => {
    expect(screen.getByRole('heading', { level: 1, name: 'Hylian Tomato' })).toBeInTheDocument();
    expect(screen.getByText('11 recipes in Tears of the Kingdom')).toBeInTheDocument();
    expect(getCards()).toHaveLength(11);
  });

  test('shows the recipes of another ingredient', () => {
    pickIngredient('Mighty Carp');

    expect(screen.getByRole('heading', { level: 1, name: 'Mighty Carp' })).toBeInTheDocument();
    expect(screen.getAllByText('Mighty Carp fits here').length).toBeGreaterThan(0);
  });

  test('filters by how the recipe uses the ingredient', () => {
    click('Needs this item (7)');
    expect(getCards()).toHaveLength(7);

    click('Accepts it by category (4)');
    expect(getCards()).toHaveLength(4);
  });

  test('searches the ingredient list', () => {
    type('Choose an ingredient', 'carp');
    expect(screen.getByRole('option', { name: 'Sanke Carp' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Apple' })).not.toBeInTheDocument();

    type('Choose an ingredient', 'xyz');
    expect(screen.getByText('No ingredient with that name in this game.')).toBeInTheDocument();
  });

  test('explains when the ingredient cancels the chosen effect', () => {
    pickIngredient('Hydromelon');
    chooseEffect('mighty');

    expect(getCards()).toHaveLength(0);
    expect(
      screen.getByText(/^Hydromelon gives "Heat resistance", which cancels the chosen effect/),
    ).toBeInTheDocument();
  });
});

describe('all recipes', () => {
  beforeEach(() => {
    openApp();
    click('All recipes');
  });

  test('lists every recipe', () => {
    expect(screen.getByText('160 recipes in Tears of the Kingdom')).toBeInTheDocument();
    expect(getCards()).toHaveLength(160);
  });

  test('combines search, dish type and effect', () => {
    type('Recipe or ingredient name', 'risotto');
    expect(screen.getByText('5 of 160 recipes in Tears of the Kingdom')).toBeInTheDocument();

    chooseEffect('mighty');
    const withMighty = getCards();
    expect(withMighty.length).toBeLessThan(5);
    for (const card of withMighty) {
      expect(within(card).getByText('Attack up (Mighty)')).toBeInTheDocument();
    }

    click('Omelets');
    expect(screen.getByText(/^No recipes match these filters/)).toBeInTheDocument();

    click('Clear effect');
    type('Recipe or ingredient name', '');
    expect(getCards()).toHaveLength(4);
  });
});

describe('games', () => {
  test('switching updates recipes, ingredients, effects and the accent color', () => {
    openApp();
    const countEffects = () =>
      within(screen.getByRole('combobox', { name: 'Effect' })).getAllByRole('option').length - 1;
    expect(countEffects()).toBe(19);

    click('Breath of the Wild');

    expect(countEffects()).toBe(11);
    expect(screen.queryByRole('option', { name: 'Hylian Tomato' })).not.toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Hearty Durian' })).toBeInTheDocument();
    expect(document.querySelector('[data-game="botw"]')).toBeInTheDocument();

    click('All recipes');
    expect(screen.getByText('128 recipes in Breath of the Wild')).toBeInTheDocument();
  });
});

describe('page address', () => {
  test('restores a shared search', () => {
    openApp('?game=botw&view=allRecipes&type=omelets');

    expect(getCards()).toHaveLength(3);
  });

  test('follows the choices', () => {
    openApp();
    pickIngredient('Apple');
    chooseEffect('mighty');

    expect(window.location.search).toBe('?ingredient=apple&effect=mighty');
  });
});

test('the footer links to the sources', () => {
  openApp();
  const footer = within(screen.getByRole('contentinfo'));

  expect(footer.getByText(/not affiliated with Nintendo/)).toBeInTheDocument();
  expect(footer.getByRole('link', { name: 'Zelda Dungeon Wiki' })).toHaveAttribute('href');
  expect(footer.getByRole('link', { name: 'botw-cookbook' })).toHaveAttribute('href');
});
