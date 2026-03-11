# Vue3 + Quasar 2 스타터킷

Vue3, Quasar 2, TypeScript, Pinia를 사용하여 구축한 완성도 높은 웹 애플리케이션 스타터킷입니다.

## 주요 기능

- ✅ 사용자 인증 (회원가입, 로그인, 로그아웃, 회원탈퇴)
- ✅ Thread 스타일 게시판 (게시글 CRUD, 댓글, 대댓글)
- ✅ 게시글 좋아요 기능
- ✅ 페이지네이션
- ✅ Mock API 지원 (개발 시 API 없이 동작 가능)
- ✅ TypeScript 완벽 지원
- ✅ 라우터 기반 인증 가드
- ✅ Quasar UI 컴포넌트

## 기술 스택

- **프론트엔드**: Vue 3 (Composition API)
- **UI 프레임워크**: Quasar 2
- **상태 관리**: Pinia
- **라우팅**: Vue Router 4
- **언어**: TypeScript
- **HTTP 클라이언트**: axios
- **빌드 도구**: Vite

## 환경 설정

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example`을 참고하여 `.env` 파일을 생성하세요:

```bash
# API 설정
VITE_API_BASE_URL=http://localhost:3000/api

# Mock 모드 (true일 때 API 없이 Mock 데이터 사용)
VITE_USE_MOCK=true
```

## 사용 방법

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`으로 접속하세요.

### 타입 체크

```bash
npm run type-check
```

### 린트 실행

```bash
npm run lint
```

### 프로덕션 빌드

```bash
npm run build
```

### 프로덕션 빌드 미리보기

```bash
npm run preview
```

## Mock 모드 사용

개발 중에는 `.env` 파일에서 `VITE_USE_MOCK=true`로 설정하여 API 없이 Mock 데이터로 개발할 수 있습니다.

### Mock 데이터 로그인

기본 Mock 사용자:
- **이메일**: user1@example.com
- **비밀번호**: password123

## 프로젝트 구조

```
src/
├── api/               # API 모듈 (auth.ts, posts.ts)
├── assets/            # 정적 자산
├── components/        # 재사용 가능한 컴포넌트
│   ├── layout/       # 레이아웃 컴포넌트
│   └── posts/        # 게시판 관련 컴포넌트
├── composables/       # Vue Composables
├── css/              # 스타일 (Quasar 변수 등)
├── mocks/            # Mock 데이터
├── router/           # Vue Router 설정
├── stores/           # Pinia 스토어
├── types/            # TypeScript 타입 정의
├── utils/            # 유틸리티 (storage, api 인스턴스 등)
├── views/            # 페이지 컴포넌트
│   ├── auth/        # 인증 페이지
│   └── posts/       # 게시판 페이지
└── App.vue          # 루트 컴포넌트
```

## 라우트 구조

| 경로 | 설명 | 인증 필요 |
|------|------|---------|
| `/` | 홈페이지 | ✗ |
| `/auth/login` | 로그인 | ✗ |
| `/auth/register` | 회원가입 | ✗ |
| `/posts` | 게시판 목록 | ✗ |
| `/posts/:id` | 게시글 상세 | ✗ |
| `/posts/create` | 게시글 작성 | ✓ |
| `/posts/:id/edit` | 게시글 수정 | ✓ |
| `/profile` | 프로필 | ✓ |

## API 명세

### 인증 API

#### 로그인
```typescript
POST /auth/login
{
  email: string
  password: string
}
→ { token: string, user: User }
```

#### 회원가입
```typescript
POST /auth/register
{
  email: string
  name: string
  password: string
  passwordConfirm: string
}
→ { token: string, user: User }
```

#### 로그아웃
```typescript
POST /auth/logout
```

#### 회원탈퇴
```typescript
DELETE /auth/withdraw
```

### 게시판 API

#### 게시글 목록 조회
```typescript
GET /posts?page=1&pageSize=10
→ PaginatedResponse<Post>
```

#### 게시글 상세 조회
```typescript
GET /posts/:id
→ PostDetail
```

#### 게시글 작성
```typescript
POST /posts
{
  title: string
  content: string
}
→ Post
```

#### 게시글 수정
```typescript
PUT /posts/:id
{
  title: string
  content: string
}
→ Post
```

#### 게시글 삭제
```typescript
DELETE /posts/:id
```

#### 게시글 좋아요
```typescript
POST /posts/:id/like
→ Post
```

#### 게시글 좋아요 취소
```typescript
DELETE /posts/:id/like
→ Post
```

#### 댓글 작성
```typescript
POST /posts/:id/comments
{
  content: string
  parentCommentId?: string (대댓글인 경우)
}
→ Comment
```

#### 댓글 수정
```typescript
PUT /posts/:id/comments/:commentId
{
  content: string
}
→ Comment
```

#### 댓글 삭제
```typescript
DELETE /posts/:id/comments/:commentId
```

## IDE 설정

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) 추천

## 테스트

### 단위 테스트 (Vitest)

```bash
npm run test:unit
```

### E2E 테스트 (Playwright)

```bash
# 브라우저 설치
npx playwright install

# 테스트 실행
npm run test:e2e
```

## 라이선스

MIT
