<template>
  <div class="post-detail-view">
    <!-- 로딩 -->
    <q-linear-progress
      v-if="postsStore.isLoading"
      indeterminate
      color="primary"
    />

    <!-- 게시글 상세 -->
    <q-card v-if="postsStore.currentPost" class="q-mb-lg" flat bordered>
      <q-card-section>
        <div class="text-h5 q-mb-md">{{ postsStore.currentPost.title }}</div>
        <div class="row items-center justify-between text-grey-7">
          <div>
            {{ postsStore.currentPost.userName }} ·
            {{ formatDate(postsStore.currentPost.createdAt) }}
          </div>
          <div v-if="isAuthor" class="row q-gutter-sm">
            <q-btn
              flat
              dense
              icon="edit"
              size="sm"
              :to="{ name: 'postEdit', params: { id: route.params.id } }"
            />
            <q-btn
              flat
              dense
              icon="delete"
              size="sm"
              @click="handleDelete"
            />
          </div>
        </div>
      </q-card-section>
      <q-separator />
      <q-card-section class="post-content">
        {{ postsStore.currentPost.content }}
      </q-card-section>
      <q-separator />
      <q-card-section class="row items-center justify-between">
        <div class="row q-gutter-lg">
          <q-btn
            flat
            dense
            :color="postsStore.currentPost.isLiked ? 'negative' : 'grey-7'"
            :icon="postsStore.currentPost.isLiked ? 'favorite' : 'favorite_border'"
            :label="`${postsStore.currentPost.likes}`"
            @click="handleLike"
          />
          <q-btn
            flat
            dense
            icon="comment"
            :label="`${postsStore.currentPost.commentsCount}`"
          />
        </div>
      </q-card-section>
    </q-card>

    <!-- 댓글 입력 폼 -->
    <CommentForm
      v-if="authStore.isAuthenticated"
      :post-id="route.params.id as string"
      class="q-mb-lg"
    />

    <!-- 댓글 목록 -->
    <div v-if="postsStore.currentPost">
      <h3 class="q-mb-md">댓글 ({{ postsStore.currentPost.commentsCount }})</h3>
      <div class="q-gutter-md">
        <CommentItem
          v-for="comment in postsStore.currentPost.comments"
          :key="comment.id"
          :comment="comment"
          :post-id="route.params.id as string"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/auth'
import { usePostsStore } from '@/stores/posts'
import CommentForm from '@/components/posts/CommentForm.vue'
import CommentItem from '@/components/posts/CommentItem.vue'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const authStore = useAuthStore()
const postsStore = usePostsStore()

const isAuthor = computed(
  () => postsStore.currentPost?.userId === authStore.user?.id
)

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('ko-KR')
}

async function handleLike(): Promise<void> {
  if (postsStore.currentPost?.isLiked) {
    await postsStore.unlikePost(route.params.id as string)
  } else {
    await postsStore.likePost(route.params.id as string)
  }
}

async function handleDelete(): Promise<void> {
  $q.dialog({
    title: '게시글 삭제',
    message: '정말로 이 게시글을 삭제하시겠습니까?',
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await postsStore.deletePost(route.params.id as string)
      router.push({ name: 'postList' })
    } catch {
      // 에러는 스토어에서 처리됨
    }
  })
}

onMounted(async () => {
  await postsStore.fetchPostDetail(route.params.id as string)
})
</script>

<style scoped>
.post-detail-view {
  max-width: 800px;
  margin: 0 auto;
}

.post-content {
  min-height: 200px;
  line-height: 1.8;
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
