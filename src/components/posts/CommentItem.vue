<template>
  <div class="comment-item" :style="{ marginLeft: `${depth * 20}px` }">
    <!-- 댓글 카드 -->
    <q-card flat class="q-mb-sm">
      <q-card-section class="q-pa-md">
        <!-- 헤더 -->
        <div class="row items-center justify-between q-mb-sm">
          <div class="text-subtitle2 text-weight-bold">{{ comment.userName }}</div>
          <div class="text-caption text-grey-7">
            {{ formatDate(comment.createdAt) }}
          </div>
        </div>

        <!-- 내용 -->
        <div class="text-body2 q-mb-md">{{ comment.content }}</div>

        <!-- 액션 버튼 -->
        <div class="row items-center q-gutter-sm">
          <q-btn
            v-if="depth < 2"
            flat
            dense
            size="sm"
            label="답글"
            @click="toggleReplyForm"
          />
          <q-btn
            v-if="isAuthor"
            flat
            dense
            size="sm"
            label="수정"
            @click="toggleEditForm"
          />
          <q-btn
            v-if="isAuthor"
            flat
            dense
            size="sm"
            label="삭제"
            @click="handleDelete"
          />
        </div>
      </q-card-section>
    </q-card>

    <!-- 답글 폼 -->
    <CommentForm
      v-if="showReplyForm"
      :post-id="postId"
      :parent-comment-id="comment.id"
      class="q-mb-md"
      @submit="toggleReplyForm"
    />

    <!-- 자식 댓글 -->
    <CommentItem
      v-for="reply in comment.replies"
      :key="reply.id"
      :comment="reply"
      :post-id="postId"
      :depth="depth + 1"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/auth'
import { usePostsStore } from '@/stores/posts'
import type { Comment } from '@/types'
import CommentForm from './CommentForm.vue'

interface Props {
  comment: Comment
  postId: string
  depth?: number
}

const props = withDefaults(defineProps<Props>(), {
  depth: 0,
})

const $q = useQuasar()
const authStore = useAuthStore()
const postsStore = usePostsStore()

const showReplyForm = ref(false)
const showEditForm = ref(false)

const isAuthor = computed(() => props.comment.userId === authStore.user?.id)

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('ko-KR')
}

function toggleReplyForm(): void {
  showReplyForm.value = !showReplyForm.value
}

function toggleEditForm(): void {
  showEditForm.value = !showEditForm.value
}

async function handleDelete(): Promise<void> {
  $q.dialog({
    title: '댓글 삭제',
    message: '정말로 이 댓글을 삭제하시겠습니까?',
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await postsStore.deleteComment(props.postId, props.comment.id)
    } catch {
      // 에러는 스토어에서 처리됨
    }
  })
}
</script>

<style scoped>
.comment-item {
  width: 100%;
}

q-card {
  background: #f9f9f9;
}

.q-btn {
  text-transform: none;
}
</style>
