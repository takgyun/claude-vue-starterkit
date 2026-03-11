import { computed } from 'vue'
import { usePostsStore } from '@/stores/posts'

export function usePosts() {
  const postsStore = usePostsStore()

  const posts = computed(() => postsStore.posts)
  const currentPost = computed(() => postsStore.currentPost)
  const isLoading = computed(() => postsStore.isLoading)
  const pagination = computed(() => postsStore.pagination)
  const hasNextPage = computed(() => postsStore.hasNextPage)
  const hasPrevPage = computed(() => postsStore.hasPrevPage)

  const fetchPosts = postsStore.fetchPosts
  const fetchPostDetail = postsStore.fetchPostDetail
  const createPost = postsStore.createPost
  const updatePost = postsStore.updatePost
  const deletePost = postsStore.deletePost
  const likePost = postsStore.likePost
  const unlikePost = postsStore.unlikePost
  const createComment = postsStore.createComment
  const updateComment = postsStore.updateComment
  const deleteComment = postsStore.deleteComment

  return {
    posts,
    currentPost,
    isLoading,
    pagination,
    hasNextPage,
    hasPrevPage,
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
}
