import { vi } from 'vitest'

// Quasar notify mock
vi.mock('quasar', async (importOriginal) => {
  const actual = await importOriginal<typeof import('quasar')>()
  return {
    ...actual,
    useQuasar: () => ({
      notify: vi.fn(),
      platform: actual.Platform,
    }),
  }
})

// localStorage 초기화
beforeEach(() => {
  localStorage.clear()
  // Mock 환경변수 설정
  vi.stubEnv('VITE_USE_MOCK', 'true')
})

afterEach(() => {
  vi.unstubAllEnvs()
})
