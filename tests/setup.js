import { expect, afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/vue'

// Cleanup después de cada test
afterEach(() => {
  cleanup()
})
