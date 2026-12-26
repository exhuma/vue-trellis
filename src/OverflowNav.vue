<script setup lang="ts" generic="T">
// A navigation bar on one line. Entries that do not fit go to the `more` slot,
// from the end of the list. The current entry always stays in the bar.
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'

const props = defineProps<{
  /** All entries, the most important first: the last ones move out first. */
  entries: readonly T[]
  /** The entry of the open page, one of `entries`. It never moves out. */
  current?: T
}>()

defineSlots<{
  /** One entry in the bar, usually a link. */
  entry(props: { entry: T; current: boolean }): unknown
  /** The "More" button with its menu. Only used when entries do not fit. */
  more(props: { entries: T[] }): unknown
}>()

const nav = useTemplateRef<HTMLElement>('nav')
const ruler = useTemplateRef<HTMLElement>('ruler')

// Everything fits until it is measured.
const room = ref(Infinity)
const gap = ref(0)
// One width for each entry, then the width of the `more` slot.
const widths = ref<number[]>([])

const widthOf = (element: Element) => element.getBoundingClientRect().width

function measure() {
  if (!nav.value || !ruler.value) return
  const style = getComputedStyle(nav.value)
  const pixels = (value: string) => parseFloat(value) || 0
  room.value =
    nav.value.clientWidth -
    pixels(style.paddingLeft) -
    pixels(style.paddingRight)
  gap.value = pixels(style.columnGap)
  widths.value = [...ruler.value.children].map(widthOf)
}

// The ruler changes size with the entries, the font and the gap.
let observer: ResizeObserver | undefined
onMounted(() => {
  observer = new ResizeObserver(measure)
  observer.observe(nav.value!)
  observer.observe(ruler.value!)
})
onBeforeUnmount(() => observer?.disconnect())

function fits(indexes: number[], more: number[]): boolean {
  const parts = [...indexes.map((index) => widths.value[index] ?? 0), ...more]
  const gaps = gap.value * (parts.length - 1)
  return parts.reduce((sum, width) => sum + width, gaps) <= room.value
}

const shown = computed(() => {
  const all = props.entries.map((_, index) => index)
  if (fits(all, [])) return all
  const more = [widths.value[all.length] ?? 0]
  const isCurrent = (index: number) => props.entries[index] === props.current
  for (let count = all.length - 1; count > 0; count--) {
    const some = all.filter((index) => index < count || isCurrent(index))
    if (fits(some, more)) return some
  }
  return all.filter(isCurrent)
})

const hidden = computed(() =>
  props.entries.filter((_, index) => !shown.value.includes(index))
)
</script>

<template>
  <nav ref="nav" class="overflow-nav">
    <div v-for="index in shown" :key="index" class="part">
      <slot
        name="entry"
        :entry="entries[index]"
        :current="entries[index] === current"
      />
    </div>
    <div v-if="hidden.length" class="part">
      <slot name="more" :entries="hidden" />
    </div>

    <!-- Never visible: a copy of every part, to measure them. The entries are
         drawn as current, because that style is usually the widest. -->
    <div ref="ruler" class="ruler" aria-hidden="true" inert>
      <div v-for="(entry, index) in entries" :key="index" class="part">
        <slot name="entry" :entry="entry" :current="true" />
      </div>
      <div class="part">
        <slot name="more" :entries="[]" />
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* Only what measuring needs. The app sets everything else, also the gap. */
.overflow-nav {
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
}

.part {
  display: flex;
  flex: none;
  white-space: nowrap;
}

.ruler {
  position: absolute;
  display: flex;
  gap: inherit;
  visibility: hidden;
}
</style>
