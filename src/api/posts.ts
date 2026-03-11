import type { Post, PostDetail, PostPayload, PaginatedResponse, Comment } from '@/types'
import apiClient from '@/utils/api'
import { mockPosts, mockComments } from '@/mocks/data'

const useMock = import.meta.env.VITE_USE_MOCK === 'true'

// 게시글 목록 조회
export async function getPosts(
  page: number = 1,
  pageSize: number = 10
): Promise<PaginatedResponse<Post>> {
  if (useMock) {
    // Mock 데이터 페이지네이션
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const paginatedData = mockPosts.slice(start, end)
    return {
      data: paginatedData,
      total: mockPosts.length,
      page,
      pageSize,
      totalPages: Math.ceil(mockPosts.length / pageSize),
    }
  }

  const response = await apiClient.get<PaginatedResponse<Post>>('/posts', {
    params: { page, pageSize },
  })
  return response.data
}

// 게시글 상세 조회
export async function getPostDetail(postId: string): Promise<PostDetail> {
  if (useMock) {
    const post = mockPosts.find((p) => p.id === postId)
    if (!post) {
      throw new Error('게시글을 찾을 수 없습니다.')
    }
    // 댓글 트리 구성 (parentCommentId 기준)
    const postComments = mockComments.filter((c) => c.postId === postId)
    return {
      ...post,
      comments: postComments.filter((c) => !c.parentCommentId),
    }
  }

  const response = await apiClient.get<PostDetail>(`/posts/${postId}`)
  return response.data
}

// 게시글 작성
export async function createPost(payload: PostPayload): Promise<Post> {
  if (useMock) {
    const newPost: Post = {
      id: String(mockPosts.length + 1),
      userId: '1', // Mock에서는 고정값
      userName: '사용자 1',
      title: payload.title,
      content: payload.content,
      likes: 0,
      commentsCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      isLiked: false,
    }
    mockPosts.unshift(newPost)
    return newPost
  }

  const response = await apiClient.post<Post>('/posts', payload)
  return response.data
}

// 게시글 수정
export async function updatePost(postId: string, payload: PostPayload): Promise<Post> {
  if (useMock) {
    const post = mockPosts.find((p) => p.id === postId)
    if (!post) {
      throw new Error('게시글을 찾을 수 없습니다.')
    }
    post.title = payload.title
    post.content = payload.content
    post.updatedAt = new Date()
    return post
  }

  const response = await apiClient.put<Post>(`/posts/${postId}`, payload)
  return response.data
}

// 게시글 삭제
export async function deletePost(postId: string): Promise<void> {
  if (useMock) {
    const index = mockPosts.findIndex((p) => p.id === postId)
    if (index !== -1) {
      mockPosts.splice(index, 1)
    }
    return
  }

  await apiClient.delete(`/posts/${postId}`)
}

// 게시글 좋아요
export async function likePost(postId: string): Promise<Post> {
  if (useMock) {
    const post = mockPosts.find((p) => p.id === postId)
    if (!post) {
      throw new Error('게시글을 찾을 수 없습니다.')
    }
    if (!post.isLiked) {
      post.likes++
      post.isLiked = true
    }
    return post
  }

  const response = await apiClient.post<Post>(`/posts/${postId}/like`)
  return response.data
}

// 게시글 좋아요 취소
export async function unlikePost(postId: string): Promise<Post> {
  if (useMock) {
    const post = mockPosts.find((p) => p.id === postId)
    if (!post) {
      throw new Error('게시글을 찾을 수 없습니다.')
    }
    if (post.isLiked) {
      post.likes--
      post.isLiked = false
    }
    return post
  }

  const response = await apiClient.delete<Post>(`/posts/${postId}/like`)
  return response.data
}

// 댓글 작성
export async function createComment(
  postId: string,
  content: string,
  parentCommentId?: string
): Promise<Comment> {
  if (useMock) {
    const newComment: Comment = {
      id: String(mockComments.length + 1),
      postId,
      parentCommentId,
      userId: '1', // Mock에서는 고정값
      userName: '사용자 1',
      content,
      createdAt: new Date(),
      depth: parentCommentId ? 1 : 0,
    }
    mockComments.push(newComment)
    return newComment
  }

  const response = await apiClient.post<Comment>(`/posts/${postId}/comments`, {
    content,
    parentCommentId,
  })
  return response.data
}

// 댓글 수정
export async function updateComment(postId: string, commentId: string, content: string): Promise<Comment> {
  if (useMock) {
    const comment = mockComments.find((c) => c.id === commentId)
    if (!comment) {
      throw new Error('댓글을 찾을 수 없습니다.')
    }
    comment.content = content
    return comment
  }

  const response = await apiClient.put<Comment>(`/posts/${postId}/comments/${commentId}`, {
    content,
  })
  return response.data
}

// 댓글 삭제
export async function deleteComment(postId: string, commentId: string): Promise<void> {
  if (useMock) {
    const index = mockComments.findIndex((c) => c.id === commentId)
    if (index !== -1) {
      mockComments.splice(index, 1)
    }
    return
  }

  await apiClient.delete(`/posts/${postId}/comments/${commentId}`)
}
