import { afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'

import OverflowNav from '../src/OverflowNav.vue'

const entries = ['Kits', 'Teams', 'Prompts', 'Metrics', 'Connect']

// jsdom has no layout: the bar gets `room`, every part is 50 wide.
async function mountNav(room: number, current?: string, style = '') {
  let measure = () => {}
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        measure = callback
      }
      observe() {}
      disconnect() {}
    }
  )
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(room)
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 0, 50, 20)
  )
  const wrapper = mount(OverflowNav<string>, {
    props: { entries, current },
    attrs: { style },
    slots: {
      entry: ({ entry, current }) => h(current ? 'b' : 'a', entry),
      more: ({ entries }) => h('button', `More: ${entries.join(' ')}`),
    },
    attachTo: document.body,
  })
  measure()
  await nextTick()
  return wrapper.findAll('nav > .part > *').map((part) => part.html())
}

afterEach(() => {
  vi.restoreAllMocks()
  document.body.innerHTML = ''
})

describe('OverflowNav', () => {
  it.each([
    [
      'everything when it just fits',
      { room: 250 },
      'Kits Teams Prompts Metrics Connect',
    ],
    [
      'the first entries, the others under More',
      { room: 249 },
      'Kits Teams Prompts [More: Metrics Connect]',
    ],
    [
      'the current entry last',
      { room: 200, current: 'Connect' },
      'Kits Teams *Connect* [More: Prompts Metrics]',
    ],
    [
      'only the current entry on a tiny bar',
      { room: 60, current: 'Metrics' },
      '*Metrics* [More: Kits Teams Prompts Connect]',
    ],
    [
      'only More on a tiny bar without a current entry',
      { room: 60 },
      '[More: Kits Teams Prompts Metrics Connect]',
    ],
    [
      'fewer entries when the app sets a gap',
      { room: 250, style: 'column-gap: 10px' },
      'Kits Teams Prompts [More: Metrics Connect]',
    ],
    [
      'fewer entries when the app sets a padding',
      { room: 250, style: 'padding-left: 10px' },
      'Kits Teams Prompts [More: Metrics Connect]',
    ],
  ])('shows %s', async (_, { room, current, style }: Bar, expected) => {
    const parts = await mountNav(room, current, style)
    const text = parts
      .join(' ')
      .replace(/<\/?a>/g, '')
      .replace(/<\/?b>/g, '*')
      .replace('<button>', '[')
      .replace('</button>', ']')
    expect(text).toBe(expected)
  })
})

interface Bar {
  room: number
  current?: string
  style?: string
}
