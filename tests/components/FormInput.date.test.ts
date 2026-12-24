import { flushPromises, mount } from '@vue/test-utils'
import { expect, it } from 'vitest'

import FormInput from '../../src/components/FormInput.vue'

it('positions the calendar as fixed so scrollable containers do not clip it', async () => {
  const wrapper = mount(FormInput, {
    attachTo: document.body,
    props: { id: 'date', name: 'date', label: 'Fecha', type: 'date', modelValue: '2027-01-15' },
  })

  try {
    await flushPromises()

    const menuWrapper = wrapper.get('.dp--menu-wrapper').element as HTMLElement
    expect(menuWrapper.style.position).toBe('fixed')
  } finally {
    wrapper.unmount()
  }
})
