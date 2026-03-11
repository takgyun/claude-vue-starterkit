// 댓글
export interface Comment {
  id: string
  postId: string
  parentCommentId?: string
  userId: string
  userName: string
  content: string
  createdAt: Date
  depth: number
  replies?: Comment[]
}

// 게시글
export interface Post {
  id: string
  userId: string
  userName: string
  title: string
  content: string
  likes: number
  commentsCount: number
  createdAt: Date
  updatedAt: Date
  isLiked?: boolean
}

// 게시글 상세
export interface PostDetail extends Post {
  comments: Comment[]
}

// 게시글 작성/수정 요청
export interface PostPayload {
  title: string
  content: string
}

// 페이지네이션 응답
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
