import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

export function useAuth() {
  const authStore = useAuthStore()

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.user)
  const isLoading = computed(() => authStore.isLoading)

  const login = authStore.login
  const register = authStore.register
  const logout = authStore.logout
  const withdraw = authStore.withdraw

  return {
    isAuthenticated,
    user,
    isLoading,
    login,
    register,
    logout,
    withdraw,
  }
}
