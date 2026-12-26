<script setup lang="ts">
import OverflowNav from '@trellis/OverflowNav.vue'

const pages = [
  { title: 'Home', href: '/' },
  { title: 'Projects', href: '/projects' },
  { title: 'Workshops', href: '/workshops' },
  { title: 'Articles', href: '/articles' },
  { title: 'Contact', href: '/contact' },
]
const open = pages.find((page) => page.href === location.pathname)
</script>

<template>
  <OverflowNav class="menu" aria-label="Main" :entries="pages" :current="open">
    <template #entry="{ entry, current }">
      <a :href="entry.href" :aria-current="current ? 'page' : undefined">
        {{ entry.title }}
      </a>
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
  gap: 24px;
  padding: 12px 16px;
}

a {
  color: inherit;
  text-decoration: none;
}

[aria-current] {
  font-weight: 600;
  box-shadow: 0 2px;
}

.more {
  position: relative;
}

summary {
  cursor: pointer;
}

.flyout {
  position: absolute;
  top: 28px;
  right: 0;
  display: grid;
  gap: 12px;
  padding: 12px 16px;
  background: white;
  box-shadow: 0 2px 8px rgb(0 0 0 / 0.3);
}
</style>
