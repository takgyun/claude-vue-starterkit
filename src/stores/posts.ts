import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Post, PostDetail, PostPayload, Comment } from '@/types'
import * as postsApi from '@/api/posts'
import { useQuasar } from 'quasar'

export const usePostsStore = defineStore('posts', () => {
  const $q = useQuasar()

  // 상태
  const posts = ref<Post[]>([])
  const currentPost = ref<PostDetail | null>(null)
  const isLoading = ref(false)
  const pagination = ref({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 0,
  })

  // 계산된 속성
  const totalPosts = computed(() => pagination.value.total)
  const hasNextPage = computed(() => pagination.value.page < pagination.value.totalPages)
  const hasPrevPage = computed(() => pagination.value.page > 1)

  // 게시글 목록 조회
  async function fetchPosts(page: number = 1, pageSize: number = 10): Promise<void> {
    try {
      isLoading.value = true
      const response = await postsApi.getPosts(page, pageSize)
      posts.value = response.data
      pagination.value = {
        page: response.page,
        pageSize: response.pageSize,
        total: response.total,
        totalPages: response.totalPages,
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : '게시글 목록 조회 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // 게시글 상세 조회
  async function fetchPostDetail(postId: string): Promise<void> {
    try {
      isLoading.value = true
      currentPost.value = await postsApi.getPostDetail(postId)
    } catch (error) {
      const message = error instanceof Error ? error.message : '게시글 조회 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // 게시글 작성
  async function createPost(payload: PostPayload): Promise<Post> {
    try {
      isLoading.value = true
      const post = await postsApi.createPost(payload)
      posts.value.unshift(post)
      $q.notify({
        type: 'positive',
        message: '게시글이 작성되었습니다.',
      })
      return post
    } catch (error) {
      const message = error instanceof Error ? error.message : '게시글 작성 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // 게시글 수정
  async function updatePost(postId: string, payload: PostPayload): Promise<Post> {
    try {
      isLoading.value = true
      const updatedPost = await postsApi.updatePost(postId, payload)
      const index = posts.value.findIndex((p) => p.id === postId)
      if (index !== -1) {
        posts.value[index] = updatedPost
      }
      if (currentPost.value?.id === postId) {
        currentPost.value.title = updatedPost.title
        currentPost.value.content = updatedPost.content
        currentPost.value.updatedAt = updatedPost.updatedAt
      }
      $q.notify({
        type: 'positive',
        message: '게시글이 수정되었습니다.',
      })
      return updatedPost
    } catch (error) {
      const message = error instanceof Error ? error.message : '게시글 수정 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // 게시글 삭제
  async function deletePost(postId: string): Promise<void> {
    try {
      isLoading.value = true
      await postsApi.deletePost(postId)
      const index = posts.value.findIndex((p) => p.id === postId)
      if (index !== -1) {
        posts.value.splice(index, 1)
      }
      if (currentPost.value?.id === postId) {
        currentPost.value = null
      }
      $q.notify({
        type: 'positive',
        message: '게시글이 삭제되었습니다.',
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : '게시글 삭제 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    } finally {
      isLoading.value = false
    }
  }

  // 게시글 좋아요
  async function likePost(postId: string): Promise<void> {
    try {
      const updatedPost = await postsApi.likePost(postId)
      const index = posts.value.findIndex((p) => p.id === postId)
      if (index !== -1) {
        posts.value[index] = updatedPost
      }
      if (currentPost.value?.id === postId) {
        currentPost.value.likes = updatedPost.likes
        currentPost.value.isLiked = updatedPost.isLiked
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : '좋아요 처리 실패'
      $q.notify({
        type: 'negative',
        message,
      })
    }
  }

  // 게시글 좋아요 취소
  async function unlikePost(postId: string): Promise<void> {
    try {
      const updatedPost = await postsApi.unlikePost(postId)
      const index = posts.value.findIndex((p) => p.id === postId)
      if (index !== -1) {
        posts.value[index] = updatedPost
      }
      if (currentPost.value?.id === postId) {
        currentPost.value.likes = updatedPost.likes
        currentPost.value.isLiked = updatedPost.isLiked
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : '좋아요 취소 실패'
      $q.notify({
        type: 'negative',
        message,
      })
    }
  }

  // 댓글 작성
  async function createComment(postId: string, content: string, parentCommentId?: string): Promise<Comment> {
    try {
      const comment = await postsApi.createComment(postId, content, parentCommentId)
      if (currentPost.value?.id === postId) {
        currentPost.value.commentsCount++
        if (!parentCommentId) {
          currentPost.value.comments.push(comment)
        }
      }
      $q.notify({
        type: 'positive',
        message: '댓글이 작성되었습니다.',
      })
      return comment
    } catch (error) {
      const message = error instanceof Error ? error.message : '댓글 작성 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    }
  }

  // 댓글 수정
  async function updateComment(postId: string, commentId: string, content: string): Promise<Comment> {
    try {
      const updatedComment = await postsApi.updateComment(postId, commentId, content)
      // 댓글 목록 업데이트는 상세 조회 시 처리됨
      $q.notify({
        type: 'positive',
        message: '댓글이 수정되었습니다.',
      })
      return updatedComment
    } catch (error) {
      const message = error instanceof Error ? error.message : '댓글 수정 실패'
      $q.notify({
        type: 'negative',
        message,
      })
      throw error
    }
  }

  // 댓글 삭제
  async function deleteComment(postId: string, commentId: string): Promise<void> {
    try {
      await postsApi.deleteComment(postId, commentId)
      if (currentPost.value?.id === postId) {
        currentPost.value.commentsCount--
      }
      $q.notify({
        type: 'positive',
        message: '댓글이 삭제되었습니다.',
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : '댓글 삭제 실패'
      $q.notify({
        type: 'negative',
        message,
      })
    }
  }

  return {
    // 상태
    posts,
    currentPost,
    isLoading,
    pagination,
    // 계산된 속성
    totalPosts,
    hasNextPage,
    hasPrevPage,
    // 액션
    fetchPosts,
    fetchPostDetail,
    createPost,
    updatePost,
    deletePost,
    likePost,
    unlikePost,
    createComment,
    updateComment,
    deleteComment,
  }
})
