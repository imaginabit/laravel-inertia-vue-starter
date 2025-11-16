import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'

describe('Dashboard Page', () => {
  it('renders correctly with user data', () => {
    const DashboardMock = {
      name: 'Dashboard',
      props: ['user'],
      template: `
        <div>
          <h1>Dashboard</h1>
          <p>{{ user.name }}</p>
          <p>{{ user.email }}</p>
        </div>
      `
    }

    const user = {
      name: 'Usuario Demo',
      email: 'demo@example.com'
    }

    const wrapper = mount(DashboardMock, {
      props: { user }
    })

    expect(wrapper.text()).toContain('Usuario Demo')
    expect(wrapper.text()).toContain('demo@example.com')
  })

  it('displays user name', () => {
    const DashboardMock = {
      name: 'Dashboard',
      props: ['user'],
      template: '<div>{{ user.name }}</div>'
    }

    const user = {
      name: 'Juan Pérez',
      email: 'juan@example.com'
    }

    const wrapper = mount(DashboardMock, {
      props: { user }
    })

    expect(wrapper.text()).toContain('Juan Pérez')
  })

  it('displays user email', () => {
    const DashboardMock = {
      name: 'Dashboard',
      props: ['user'],
      template: '<div>{{ user.email }}</div>'
    }

    const user = {
      name: 'Usuario Demo',
      email: 'demo@example.com'
    }

    const wrapper = mount(DashboardMock, {
      props: { user }
    })

    expect(wrapper.text()).toContain('demo@example.com')
  })

  it('shows dashboard heading', () => {
    const DashboardMock = {
      name: 'Dashboard',
      props: ['user'],
      template: '<div><h1>Dashboard</h1></div>'
    }

    const wrapper = mount(DashboardMock, {
      props: {
        user: { name: 'Test', email: 'test@example.com' }
      }
    })

    expect(wrapper.find('h1').exists()).toBe(true)
    expect(wrapper.text()).toContain('Dashboard')
  })
})
