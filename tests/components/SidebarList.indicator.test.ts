import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import SidebarList from '@/components/Sidebar/SidebarList.vue'

const Icon = { template: '<svg />' }
const rect = (top: number, height: number, left = 0, width = 288) => ({ top, height, bottom: top + height, left, right: left + width, width, x: left, y: top, toJSON: () => ({}) }) as DOMRect

describe('SidebarList active indicator', () => {
  let activeTop = 300

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] })
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
      if (this.getAttribute('data-active') === 'true') return rect(activeTop, 40, 36, 240)
      return rect(0, 800)
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('ends on the active item after the groups finish animating on navigation', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes: ['/', '/sales', '/products'].map(path => ({ path, component: { template: '<div />' } })),
    })
    await router.push('/sales')
    const wrapper = mount(SidebarList, {
      props: {
        isCollapsed: false,
        menuItems: [
          { route: '/g1', name: 'Ventas', icon: Icon, children: [{ route: '/sales', name: 'Lista', icon: Icon }] },
          { route: '/g2', name: 'Productos', icon: Icon, children: [{ route: '/products', name: 'Lista', icon: Icon }] },
        ],
      },
      global: { plugins: [router] },
    })
    await flushPromises()

    await router.push('/products')
    await flushPromises()
    activeTop = 120 // the previous group has collapsed above it
    vi.advanceTimersByTime(400)
    await flushPromises()

    const { top, left, width } = (wrapper.get('nav > div').element as HTMLElement).style
    expect({ top, left, width }).toEqual({ top: '120px', left: '36px', width: '240px' })
    wrapper.unmount()
  })
})
