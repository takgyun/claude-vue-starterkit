// 사용자 정보
export interface User {
  id: string
  email: string
  name: string
  createdAt: Date
}

// 로그인 요청
export interface LoginPayload {
  email: string
  password: string
}

// 회원가입 요청
export interface RegisterPayload {
  email: string
  name: string
  password: string
  passwordConfirm: string
}

// 인증 응답
export interface AuthResponse {
  token: string
  user: User
}
