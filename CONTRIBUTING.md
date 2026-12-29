# Contributing

Thank you for helping! To suggest something or report a mistake, [open an issue](https://github.com/matheusentringer/hylian-tomato/issues). To change something yourself, open a pull request.

[README.md](README.md) explains how to run the site. Before opening a pull request, run:

```sh
npm run lint
npm run typecheck
npm test
npm run test:e2e
```

## Where things are

| Folder             | Contents                                                                    |
| ------------------ | --------------------------------------------------------------------------- |
| `src/data`         | Ingredients, categories, effects and recipes                                |
| `src/domain`       | Rules: which recipes match and which effect a dish gives. No interface code |
| `src/components`   | Reusable pieces, such as the recipe card and the icons                      |
| `src/features`     | The screens and their filters                                               |
| `src/locales`      | Every text shown on the site                                                |
| `src/assets/icons` | Images from the games                                                       |
| `e2e`              | Browser tests                                                               |

## Correcting a recipe

1. Find at least two sources, preferably one with data from the game. If they disagree, use the stricter version.
2. Change the recipe in `src/data/recipes`. Each file is one dish type.
3. Record the reason in [docs/data-sources.md](docs/data-sources.md).
4. Update `src/test/auditedResults.json`, which keeps the audited results from changing by accident.

A recipe looks like this. Its name is in `src/locales/en/recipes.json`, under the same id:

```ts
{
  id: 'honeyed-fruits',
  cookbookNumber: 117,
  slots: [anyOf('fruitExceptApples'), item('courser-bee-honey')],
}
```

- `item`: exactly this ingredient
- `oneOf`: any of the ingredients listed
- `anyOf`: any ingredient of a category from `src/data/categories.ts`

## Adding a language

1. Copy `src/locales/en` to a folder with the language code, such as `src/locales/pt-BR`, and translate the values. Keep the keys and anything between `{{ }}` or `< >`.
2. Register it in `src/i18n/resources.ts`.

Use the official names from the games in that language. The site has no language menu yet, so the first translation also needs one. Open an issue before starting, so that we can plan it together.

## Images

Do not add images from the games without opening an issue first. They belong to Nintendo and are not covered by the license of the code.

By contributing, you agree that your code is published under the [MIT license](LICENSE).
