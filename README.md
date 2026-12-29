# Hylian Tomato

An unofficial fan guide to the recipes of _The Legend of Zelda: Breath of the Wild_ and _Tears of the Kingdom_.

**[Open the site](https://matheusentringer.github.io/hylian-tomato/)**

- **By ingredient:** choose something you have and see every recipe that needs or accepts it.
- **All recipes:** search the 160 recipes of Tears of the Kingdom or the 128 of Breath of the Wild by name, ingredient or dish type.
- **By effect:** see only the recipes that can give an effect, and which ingredients keep it from being canceled.

It covers meals and elixirs made in a cooking pot. Food roasted over a fire, boiled in hot springs or frozen is left out.

## Running it

You need [Node.js](https://nodejs.org) 24 or later.

```sh
npm install
npm run dev
```

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Starts the site for development              |
| `npm run build`     | Creates the final site in `dist`             |
| `npm run lint`      | Checks code style. `npm run format` fixes it |
| `npm run typecheck` | Checks types                                 |
| `npm test`          | Runs the unit tests                          |
| `npm run test:e2e`  | Runs the browser tests. Needs Google Chrome  |

The site is built with React, TypeScript and Vite. It has no server or database.

## Contributing

Corrections, code and translations are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). To report a mistake, [open an issue](https://github.com/matheusentringer/hylian-tomato/issues).

The recipes were checked against data from the games and Zelda Wiki. See [how, and where the sources disagree](docs/data-sources.md).

## License and credits

The code is under the [MIT license](LICENSE).

**The game icons are not.** They belong to Nintendo, and this repository gives nobody permission to use them. [NOTICE.md](NOTICE.md) tells where they came from and how to request their removal.

Hylian Tomato is not affiliated with, endorsed by or sponsored by Nintendo.
