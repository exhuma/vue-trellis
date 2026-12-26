# vue-trellis

Unstyled Vue 3 components.
Like a trellis for a plant, they give the structure,
and the app gives the look.

The components need only Vue.
They contain no colours, no fonts and no component library,
so they work with Vuetify, with Reka UI and with plain CSS.

This project is not related to other projects called Trellis.

## Components

| Component                     | What it does                                                |
| ----------------------------- | ----------------------------------------------------------- |
| [`OverflowNav`](#overflownav) | Menu on one line. Entries that do not fit move into "More". |

## Add it to an app

The components are used as a git submodule, not from npm.

1. Add the submodule next to the `package.json` of the app:

   ```bash
   git submodule add https://github.com/exhuma/vue-trellis vendor/vue-trellis
   ```

2. Add the alias to `vite.config.ts`:

   ```ts
   import { fileURLToPath, URL } from 'node:url'

   export default defineConfig({
     resolve: {
       alias: {
         '@trellis': fileURLToPath(
           new URL('./vendor/vue-trellis/src', import.meta.url)
         ),
       },
     },
   })
   ```

3. Add the same path to `compilerOptions` in `tsconfig.json`:

   ```json
   "paths": { "@trellis/*": ["./vendor/vue-trellis/src/*"] }
   ```

4. In CI, check out the submodule.
   For GitHub Actions, set `submodules: true` on `actions/checkout`.

To get a newer version, run
`git submodule update --remote vendor/vue-trellis` and commit the change.

## OverflowNav

A menu on one line.
It measures its entries and moves those that do not fit into a "More" menu,
from the end of the list.
The current entry always stays in the bar.
It measures again when the window, the font or the entries change,
so there are no breakpoints to maintain.

```vue
<script setup lang="ts">
import OverflowNav from '@trellis/OverflowNav.vue'

const pages = [
  { title: 'Home', href: '/' },
  { title: 'Projects', href: '/projects' },
  { title: 'About', href: '/about' },
]
const open = pages[0]
</script>

<template>
  <OverflowNav class="menu" aria-label="Main" :entries="pages" :current="open">
    <template #entry="{ entry, current }">
      <a :href="entry.href" :class="{ current }">{{ entry.title }}</a>
    </template>
    <template #more="{ entries }">
      <details class="more">
        <summary>More</summary>
        <div class="flyout">
          <a v-for="entry in entries" :key="entry.href" :href="entry.href">
            {{ entry.title }}
          </a>
        </div>
      </details>
    </template>
  </OverflowNav>
</template>

<style scoped>
.menu {
  gap: 20px;
}

.current {
  font-weight: 600;
}

.more {
  position: relative;
}

.flyout {
  position: absolute;
  display: grid;
  background: Canvas;
}
</style>
```

With Vuetify, use a `v-menu` in the `more` slot.

| Prop      | Meaning                                                          |
| --------- | ---------------------------------------------------------------- |
| `entries` | All entries, of any type. The most important first.              |
| `current` | The entry of the open page. It must be an object from `entries`. |

| Slot    | Gets                             | Draws                           |
| ------- | -------------------------------- | ------------------------------- |
| `entry` | `entry`, `current`               | One entry in the bar.           |
| `more`  | `entries`, those that do not fit | The "More" button and its menu. |

**What the app styles:**

- The bar: set a `class` on the component.
  `gap`, `padding` and `align-items` work as on every flex container.
- The entries, the button and the menu: they are the app's own elements.

**What to know:**

- The component is a `nav` element. Give it an `aria-label`.
- The bar takes the free space of its flex container.
- Each slot is also drawn a second time in a hidden copy, to measure it.
  Tests that search for links find these copies as well.
  They are inside an element with the attribute `inert`.
- For the same reason, do not use an `id` in a slot: it would exist twice.
- The copies are drawn as current.
  If your style for the current entry is narrower than the normal one,
  an entry can move out too late.

## Develop

```bash
npm ci
npm run format:check
npm run type-check
npm test
```

The rules for components are in [AGENTS.md](AGENTS.md).
