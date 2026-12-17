import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { h } from 'vue'

import Modal from '../../src/components/Modal.vue'

it('renders header actions beside the close button, outside the body', async () => {
  const wrapper = mount(Modal, {
    props: { open: true, title: 'Detalle del DTE' },
    slots: {
      default: () => h('p', { 'data-test': 'modal-content' }, 'Contenido'),
      headerActions: () => h('button', { type: 'button', 'data-test': 'header-action' }, 'Reenviar'),
    },
  })

  try {
    const dialog = document.body.querySelector('dialog')
    const action = dialog?.querySelector('[data-test="header-action"]')
    const close = dialog?.querySelector('button[aria-label="Cerrar"]')
    const content = dialog?.querySelector('[data-test="modal-content"]')

    expect(action?.nextElementSibling).toBe(close)
    expect(content?.parentElement?.contains(action ?? null)).toBe(false)

    await wrapper.setProps({ open: false })
  } finally {
    wrapper.unmount()
  }
})
