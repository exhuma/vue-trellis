# vue-trellis

Unstyled Vue 3 components.
Like a trellis for a plant, they give the structure,
and the app gives the look.

The components need only Vue.
They contain no colours, no fonts and no component library,
so they work with Vuetify, with Reka UI and with plain CSS.

This project is not related to other projects called Trellis.

**[Documentation](https://exhuma.github.io/vue-trellis/)**, with pictures
and examples.

| Component                                                                          | What it does                                                |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| [`OverflowNav`](https://exhuma.github.io/vue-trellis/components/overflow-nav.html) | Menu on one line. Entries that do not fit move into "More". |

![A menu bar with an open "More" menu](docs/images/overflow-nav-narrow.png)

[Add it to an app](https://exhuma.github.io/vue-trellis/getting-started.html)
as a git submodule. It is not on npm.

## Develop

```bash
npm ci
npm run format:check
npm run type-check
npm test
```

The documentation is in `docs/`.
A push to `main` publishes it.

```bash
npm run docs:screenshots # needs Google Chrome; run it after a visible change
pip install -r docs/requirements.txt
sphinx-build -W -b html docs docs/_build/html
```

The rules for components are in [AGENTS.md](AGENTS.md).
