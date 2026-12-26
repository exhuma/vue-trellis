# AGENTS.md

Unstyled Vue 3 components, used by several apps as a git submodule.

Context: Library of unstyled Vue 3 components with TypeScript, shared by the
web applications of one software developer.

This repository is public.
Do not name private projects, clients or internal tools in it.

## The component brings the structure, the app brings the look

A component must work in an app with Vuetify, with Reka UI and with plain CSS,
and must never need `!important` to be restyled.

- **No look in a component.** No colours, fonts, font sizes, borders, shadows,
  radii, icons or animations. No texts either: the app passes them in.
- **Only the CSS that the behaviour needs**, such as `display: flex` for a bar
  that measures its entries. Put it into `<style scoped>`, and say in a comment
  why it is needed.
- **No component library.** The only dependency is `vue`. Import neither
  Vuetify, Reka UI nor `vue-router`, also not as a type.
- **Give the app a way to style everything.** Use the first one that works:
  1. **A slot** for everything visible. The slot gets the data and the state,
     and the app draws its own elements: links, buttons, menus.
  2. **A `class` on the component** for its root element. Do not set
     `inheritAttrs: false`. Normal CSS properties must then work: read the
     `gap` or the `padding` of the element instead of adding a prop for it.
  3. **A state as an attribute**, for example `data-open`, on elements that
     the component must draw itself.
  4. **A CSS variable** with the name of the component, for example
     `--overflow-nav-size`, when nothing above works.
- **No props for the look**, such as `color`, `dense` or `variant`.
- **Accessible without styling.** The right element, the keyboard and the ARIA
  attributes are behaviour, so they belong into the component. What the app
  must add, for example an `aria-label`, stands in the documentation.

## Contract

- Input through props and slots, output through events. No global state, no
  `inject` of something the app provides.
- `<script setup lang="ts">`, with a one-line JSDoc comment on every prop,
  event and slot.
- Components are in `src/`, one file each. Apps import them directly, so
  renaming a file, prop or slot breaks them: say so in the commit message.
- Put a component here only when a second app can use it.

## Document each component

Each component has a page in `docs/components/`, and a line in `README.md` and
in `docs/index.rst`. The page has:

1. What it does, in one or two sentences.
2. Pictures of its important states.
3. An example that works when copied, without a component library. It is a file
   in `docs/examples/`, so it is type-checked, and the pictures show exactly
   this code. Add the states to `docs/screenshots/take.mjs`.
4. Its props, slots and events.
5. **What the app styles**, and how.
6. What can surprise an app.

After a visible change, run `npm run docs:screenshots` and look at the pictures.
Invent the content of an example: no names from real apps.

The site uses Sphinx with the theme `michel-albert-sphinx`. Do not add styles to
it here.

## Tests

- jsdom has no layout. Test the decisions with fixed sizes, and look at the
  real layout in a browser, inside an app, before you open a pull request.
- Run `npm run format:check`, `npm run type-check` and `npm test`.
