# Data sources and audit

Every recipe and effect was checked on 2026-12-28 against at least two sources. This page says which ones, what was corrected and where the sources disagree.

## Sources

| Source                                                                                          | Game | Used for                                                                                 |
| ----------------------------------------------------------------------------------------------- | ---- | ---------------------------------------------------------------------------------------- |
| [leoetlino/botw](https://github.com/leoetlino/botw)                                             | BotW | Cooking table and texts extracted from the game                                          |
| [savage13/cooking](https://github.com/savage13/cooking)                                         | BotW | Ingredient types and effects extracted from the game                                     |
| [TOTK-Cooking-Calculator](https://github.com/Echocolat/TOTK-Cooking-Calculator)                 | TotK | Cooking table, ingredients, effects, texts and recipe book order extracted from the game |
| [Zelda Wiki](https://zeldawiki.wiki)                                                            | Both | Food and Materials pages of each game                                                    |
| [botw-cookbook](https://github.com/Oasiris/botw-cookbook)                                       | BotW | Effects                                                                                  |
| [Samurai Gamers](https://samurai-gamers.com/zelda-tears-of-the-kingdom/cooking-recipes-list-2/) | TotK | Third opinion on disputed recipes. Incomplete, with some mistakes                        |

These were only consulted. No file of theirs is part of this repository.

The first version of the data was compiled from Zelda Dungeon Wiki, ConsolePulse and botw-cookbook. Zelda Dungeon refuses automated access and the ConsolePulse page was not found, so neither was checked again.

## How it was checked

- **Recipes against the game:** a script followed the cooking table of each game, which lists recipes in the order the pot tries them. It cooked every combination of listed ingredients, one per slot: 18,706 in total. It also looked for ingredients that work but were missing.
- **Recipes against Zelda Wiki:** names, ingredients and recipe book numbers of all 288 recipes (160 in TotK and 128 in BotW).
- **Effects:** all 107 ingredients of TotK and 89 of BotW, against the game data and Zelda Wiki. "Any monster part" counts as one more ingredient on the site.

Some things need a different reading:

- The games have a single "Elixir" recipe, a critter with a monster part. Its name comes from the effect of the critter, so elixirs were checked through the effects.
- Dubious Food and Rock-Hard Food are what failed mixes become. They were compared by hand.
- Extra ingredients beyond the listed ones were not tested. They can turn a dish into another.

## Corrections

| Recipe                           | Before                                | Now                                                                                              | Why                                              |
| -------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------ |
| Fruitcake                        | Any fruit as the second one           | Apples, Wildberry, Hydromelon, Voltfruit, Palm Fruit, Mighty Bananas and, in BotW, Hearty Durian | With other fruits, the game makes Simmered Fruit |
| Fruit Pie                        | Any fruit except apples               | Mighty Bananas left out too                                                                      | With them, the game makes Fried Bananas          |
| Fried Wild Greens                | No note                               | Note about Stambulb                                                                              | On its own, it makes Cooked Stambulb             |
| Veggie Porridge                  | Hyrule Herb, Korok Frond or Sundelion | Any green, herb or flower                                                                        | The game, Zelda Wiki and Samurai Gamers agree    |
| Fragrant Seafood Stew, Dark Stew | Any fish                              | Any fish, crab or snail                                                                          | The game and Zelda Wiki agree                    |
| Warm Milk                        | Same name in both games               | "Milk" in TotK                                                                                   | The game texts and Zelda Wiki agree              |

BotW has **11 effects**, not 12 as first planned. Its files list 12 types, but one is plain heart recovery.

## Disagreements that remain

A combination that fails in the game is never listed. When the game accepts more than Zelda Wiki confirms for both games, the site keeps the stricter version.

| Recipe                   | On the site          | The game also accepts                  | Zelda Wiki                                  |
| ------------------------ | -------------------- | -------------------------------------- | ------------------------------------------- |
| Fish and Mushroom Skewer | Any fish             | Crab and snail                         | Any fish                                    |
| Steamed Fish             | Any fish             | Crab and snail                         | Any fish in TotK, any seafood in BotW       |
| Salt-Grilled Fish        | Any fish             | Snail                                  | Any fish in TotK, any fish or snail in BotW |
| Cheesy Risotto           | Any fish or mushroom | Crab, snail, greens, herbs and flowers | Any fish                                    |

In these, Zelda Wiki differs and the game data was followed:

| Item                          | Zelda Wiki                  | Game                                                       |
| ----------------------------- | --------------------------- | ---------------------------------------------------------- |
| Fruitcake                     | Any fruit as the second one | Only the fruits listed above                               |
| Fruit Pie                     | Any fruit except apples     | Mighty Bananas make Fried Bananas                          |
| Cheesy Omelet                 | Any mushroom                | Greens, herbs and flowers too, as Samurai Gamers also says |
| Pepper Seafood in TotK        | Any fish                    | Crab and snail too, as Zelda Wiki says for BotW            |
| Cheesy Risotto, Cheesy Omelet | Also Goat Butter            | Not needed                                                 |
| Melty Cheesy Bread            | Also Rock Salt              | Not needed                                                 |
| Curry Pilaf in BotW           | Also Bird Egg               | Not needed                                                 |
| Plain Crepe in BotW           | Also Goat Butter            | Not needed                                                 |
| Spicy Pepper in BotW          | Heat resistance             | Cold resistance, as its own description says               |

In TotK the pot also accepts Dazzlefruit and Brightbloom Seeds as fruit. They give no effect, and the site has never listed them. Adding them is an open decision.

## Changing the data

1. Find at least two sources, preferably one with data from the game.
2. Change `src/data` and record the reason here.
3. Update `src/test/auditedResults.json`, which keeps the audited results from changing by accident.
