import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, LoginPayload, RegisterPayload } from '@/types'
import * as authApi from '@/api/auth'
import { setToken, setUser, getToken, getUser, clearAuth } from '@/utils/storage'
import { useQuasar } from 'quasar'

export const useAuthStore = defineStore('auth', () => {
  const $q = useQuasar()

  // 상태
  const user = ref<User | null>(getUser())
  const token = ref<string | null>(getToken())
  const isLoading = ref(false)

  // 계산된 속성
  const isAuthenticated = computed(() => !!token.value && !!user.value)

  // 로그인
  async function login(payload: LoginPayload): Promise<void> {
    try {
      isLoading.value = true
      const response = await authApi.login(payload)
      token.value = response.token
      user.value = response.user
      setToken(response.token)
      setUser(response.user)
      $q.notify({
        type: 'positive',
        message: '로그인 성공',
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : '로그인 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // 회원가입
  async function register(payload: RegisterPayload): Promise<void> {
    try {
      isLoading.value = true
      const response = await authApi.register(payload)
      token.value = response.token
      user.value = response.user
      setToken(response.token)
      setUser(response.user)
      $q.notify({
        type: 'positive',
        message: '회원가입 성공',
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : '회원가입 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // 로그아웃
  async function logout(): Promise<void> {
    try {
      isLoading.value = true
      await authApi.logout()
      token.value = null
      user.value = null
      clearAuth()
      $q.notify({
        type: 'positive',
        message: '로그아웃 성공',
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : '로그아웃 실패'
      $q.notify({
        type: 'negative',
        message,
      })
    } finally {
      isLoading.value = false
    }
  }

  // 회원탈퇴
  async function withdraw(): Promise<void> {
    try {
      isLoading.value = true
      await authApi.withdraw()
      token.value = null
      user.value = null
      clearAuth()
      $q.notify({
        type: 'positive',
        message: '회원탈퇴 완료',
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : '회원탈퇴 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // 상태 초기화 (401 에러 시)
  function reset(): void {
    token.value = null
    user.value = null
    clearAuth()
  }

  return {
    // 상태
    user,
    token,
    isLoading,
    // 계산된 속성
    isAuthenticated,
    // 액션
    login,
    register,
    logout,
    withdraw,
    reset,
  }
})
