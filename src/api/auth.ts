import type { LoginPayload, RegisterPayload, AuthResponse } from '@/types'
import apiClient from '@/utils/api'
import { mockUsers } from '@/mocks/data'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

// 로그인
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  if (useMock) {
    // Mock 로그인
    const user = mockUsers.find((u) => u.email === payload.email)
    if (!user) {
      throw new Error('이메일 또는 비밀번호가 일치하지 않습니다.')
    }
    return {
      token: `mock_token_${user.id}`,
      user,
    }
  }

  const response = await apiClient.post<AuthResponse>('/auth/login', payload)
  return response.data
}

// 회원가입
export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  if (useMock) {
    // Mock 회원가입
    const newUser = {
      id: String(mockUsers.length + 1),
      email: payload.email,
      name: payload.name,
      createdAt: new Date(),
    }
    mockUsers.push(newUser)
    return {
      token: `mock_token_${newUser.id}`,
      user: newUser,
    }
  }

  const response = await apiClient.post<AuthResponse>('/auth/register', payload)
  return response.data
}

// 로그아웃
export async function logout(): Promise<void> {
  if (useMock) {
    // Mock 로그아웃 (별도 처리 불필요)
    return
  }

  await apiClient.post('/auth/logout')
}

// 회원탈퇴
export async function withdraw(): Promise<void> {
  if (useMock) {
    // Mock 탈퇴 (별도 처리 불필요)
    return
  }

  await apiClient.delete('/auth/withdraw')
}
