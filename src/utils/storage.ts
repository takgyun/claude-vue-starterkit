import type { User } from '@/types'

const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'auth_user',
} as const

// 토큰 저장
export function setToken(token: string): void {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token)
}

// 토큰 조회
export function getToken(): string | null {
  return localStorage.getItem(STORAGE_KEYS.TOKEN)
}

// 토큰 삭제
export function removeToken(): void {
  localStorage.removeItem(STORAGE_KEYS.TOKEN)
}

// 사용자 정보 저장
export function setUser(user: User): void {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
}

// 사용자 정보 조회
export function getUser(): User | null {
  try {
    const user = localStorage.getItem(STORAGE_KEYS.USER)
    return user ? JSON.parse(user) : null
  } catch {
    return null
  }
}

// 사용자 정보 삭제
export function removeUser(): void {
  localStorage.removeItem(STORAGE_KEYS.USER)
}

// 로그아웃 (토큰 + 사용자 정보 모두 삭제)
export function clearAuth(): void {
  removeToken()
  removeUser()
}
