import axios, { type AxiosInstance } from 'axios'
import { getToken, removeToken, removeUser } from './storage'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

// axios 인스턴스 생성
const apiClient: AxiosInstance = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 요청 인터셉터 (JWT 토큰 자동 첨부)
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 응답 인터셉터 (401 자동 로그아웃)
apiClient.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      removeToken()
      removeUser()
      // 로그인 페이지로 리다이렉트는 라우터 가드에서 처리
      window.location.href = '/auth/login'
    }
    return Promise.reject(error)
  }
)

export default apiClient
