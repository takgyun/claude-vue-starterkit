import { createRouter, createWebHistory, type RouteRecordRaw, type NavigationGuardNext, type RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// 레이아웃 컴포넌트
const MainLayout = () => import('@/components/layout/MainLayout.vue')
const AuthLayout = () => import('@/components/layout/AuthLayout.vue')

// 뷰 컴포넌트
const HomeView = () => import('@/views/HomeView.vue')
const NotFoundView = () => import('@/views/NotFoundView.vue')

// 인증 뷰
const LoginView = () => import('@/views/auth/LoginView.vue')
const RegisterView = () => import('@/views/auth/RegisterView.vue')
const ProfileView = () => import('@/views/auth/ProfileView.vue')

// 게시판 뷰
const PostListView = () => import('@/views/posts/PostListView.vue')
const PostDetailView = () => import('@/views/posts/PostDetailView.vue')
const PostCreateView = () => import('@/views/posts/PostCreateView.vue')

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: HomeView,
        meta: {
          title: 'Home',
        },
      },
      {
        path: 'posts',
        name: 'postList',
        component: PostListView,
        meta: {
          title: '게시판',
        },
      },
      {
        path: 'posts/:id',
        name: 'postDetail',
        component: PostDetailView,
        meta: {
          title: '게시글 상세',
        },
      },
      {
        path: 'posts/create',
        name: 'postCreate',
        component: PostCreateView,
        meta: {
          title: '게시글 작성',
          requiresAuth: true,
        },
      },
      {
        path: 'posts/:id/edit',
        name: 'postEdit',
        component: PostCreateView,
        meta: {
          title: '게시글 수정',
          requiresAuth: true,
        },
      },
      {
        path: 'profile',
        name: 'profile',
        component: ProfileView,
        meta: {
          title: '프로필',
          requiresAuth: true,
        },
      },
    ],
  },
  {
    path: '/auth',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        name: 'login',
        component: LoginView,
        meta: {
          title: '로그인',
          guestOnly: true,
        },
      },
      {
        path: 'register',
        name: 'register',
        component: RegisterView,
        meta: {
          title: '회원가입',
          guestOnly: true,
        },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: NotFoundView,
    meta: {
      title: '페이지를 찾을 수 없습니다',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 라우터 가드 (인증 및 메타 처리)
router.beforeEach(
  (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
    const authStore = useAuthStore()

    // 페이지 제목 설정
    const title = (to.meta.title as string) || 'Vue Starter Kit'
    document.title = `${title}`

    // requiresAuth 메타 확인
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
      next({ name: 'login', query: { redirect: to.fullPath } })
      return
    }

    // guestOnly 메타 확인
    if (to.meta.guestOnly && authStore.isAuthenticated) {
      next({ name: 'home' })
      return
    }

    next()
  }
)

export default router
