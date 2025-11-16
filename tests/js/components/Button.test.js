import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

describe('Button Component', () => {
  it('renders a button with text', () => {
    const Button = {
      name: 'Button',
      template: '<button class="btn">{{ text }}</button>',
      props: ['text']
    }

    const wrapper = mount(Button, {
      props: {
        text: 'Click Me'
      }
    })

    expect(wrapper.find('button').exists()).toBe(true)
    expect(wrapper.text()).toBe('Click Me')
  })

  it('can have custom classes', () => {
    const Button = {
      name: 'Button',
      template: '<button :class="className"><slot /></button>',
      props: ['className']
    }

    const wrapper = mount(Button, {
      props: {
        className: 'btn btn-primary'
      },
      slots: {
        default: 'Click Me'
      }
    })

    expect(wrapper.classes()).toContain('btn')
    expect(wrapper.classes()).toContain('btn-primary')
  })

  it('can be disabled', () => {
    const Button = {
      name: 'Button',
      template: '<button :disabled="isDisabled"><slot /></button>',
      props: ['isDisabled']
    }

    const wrapper = mount(Button, {
      props: {
        isDisabled: true
      },
      slots: {
        default: 'Click Me'
      }
    })

    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('disabled')).toBe('')
  })

  it('emits click event when clicked', async () => {
    const Button = {
      name: 'Button',
      template: '<button @click="$emit(\'click\')">Click</button>'
    }

    const wrapper = mount(Button)
    await wrapper.trigger('click')

    expect(wrapper.emitted()).toHaveProperty('click')
  })
})
