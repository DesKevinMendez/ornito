import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Sidebar from '@/components/Sidebar.vue'

const mountSidebar = (isCollapsed: boolean) => mount(Sidebar, {
  props: { isCollapsed, logo: '/logo.png', title: 'App', subtitle: 'Hola', version: '1.0.0', menuItems: [] },
  slots: { footer: `<template #footer="{ isCollapsed }"><a data-testid="footer">{{ isCollapsed ? 'icon' : 'label' }}</a></template>` },
  global: { stubs: { SidebarList: true } },
})

describe('Sidebar footer slot', () => {
  it('renders above the theme toggle', () => {
    const wrapper = mountSidebar(false)
    const footer = wrapper.get('[data-testid="footer"]')
    const toggle = wrapper.get('[aria-label="Toggle theme"]')

    expect(footer.element.nextElementSibling).toBe(toggle.element)
  })

  it('tells the slot whether the sidebar is collapsed', () => {
    expect(mountSidebar(false).get('[data-testid="footer"]').text()).toBe('label')
    expect(mountSidebar(true).get('[data-testid="footer"]').text()).toBe('icon')
  })
})
