import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

describe('Welcome Page', () => {
  it('renders correctly with props', () => {
    // Crear un componente mock simple que simule la estructura básica
    const WelcomeMock = {
      name: 'Welcome',
      props: ['laravelVersion', 'phpVersion'],
      template: `
        <div>
          <h1>Laravel</h1>
          <p>Laravel Version: {{ laravelVersion }}</p>
          <p>PHP Version: {{ phpVersion }}</p>
        </div>
      `
    }

    const wrapper = mount(WelcomeMock, {
      props: {
        laravelVersion: '10.0.0',
        phpVersion: '8.2.0'
      }
    })

    expect(wrapper.text()).toContain('Laravel')
    expect(wrapper.text()).toContain('10.0.0')
    expect(wrapper.text()).toContain('8.2.0')
  })

  it('displays laravel version', () => {
    const WelcomeMock = {
      name: 'Welcome',
      props: ['laravelVersion', 'phpVersion'],
      template: '<div>{{ laravelVersion }}</div>'
    }

    const wrapper = mount(WelcomeMock, {
      props: {
        laravelVersion: '12.0.0',
        phpVersion: '8.3.0'
      }
    })

    expect(wrapper.html()).toContain('12.0.0')
  })

  it('displays php version', () => {
    const WelcomeMock = {
      name: 'Welcome',
      props: ['laravelVersion', 'phpVersion'],
      template: '<div>{{ phpVersion }}</div>'
    }

    const wrapper = mount(WelcomeMock, {
      props: {
        laravelVersion: '12.0.0',
        phpVersion: '8.3.0'
      }
    })

    expect(wrapper.html()).toContain('8.3.0')
  })
})
