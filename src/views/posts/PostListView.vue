<template>
  <div class="post-list-view">
    <!-- 헤더 -->
    <div class="row items-center justify-between q-mb-lg">
      <h1 class="text-h4 q-ma-none">게시판</h1>
      <q-btn
        v-if="authStore.isAuthenticated"
        unelevated
        color="primary"
        label="글쓰기"
        icon="create"
        to="/posts/create"
      />
    </div>

    <!-- 로딩 -->
    <q-linear-progress
      v-if="postsStore.isLoading"
      indeterminate
      color="primary"
    />

    <!-- 게시글 목록 -->
    <div v-if="postsStore.posts.length > 0" class="row q-col-gutter-md q-mb-lg">
      <div
        v-for="post in postsStore.posts"
        :key="post.id"
        class="col-12"
      >
        <q-card
          flat
          bordered
          clickable
          :to="{ name: 'postDetail', params: { id: post.id } }"
          class="post-card"
        >
          <q-card-section>
            <div class="text-h6">{{ post.title }}</div>
            <div class="text-caption text-grey-7">
              {{ post.userName }} · {{ formatDate(post.createdAt) }}
            </div>
          </q-card-section>
          <q-separator />
          <q-card-section>
            <div class="text-body2 line-clamp">{{ post.content }}</div>
          </q-card-section>
          <q-card-section class="row items-center justify-between">
            <div class="row q-gutter-md text-grey-7">
              <span class="text-caption">
                <q-icon name="favorite" size="xs" />
                {{ post.likes }}
              </span>
              <span class="text-caption">
                <q-icon name="comment" size="xs" />
                {{ post.commentsCount }}
              </span>
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- 빈 상태 -->
    <q-banner v-else class="bg-grey-2">
      <template #avatar>
        <q-icon name="inbox" />
      </template>
      게시글이 없습니다.
    </q-banner>

    <!-- 페이지네이션 -->
    <div
      v-if="postsStore.pagination.totalPages > 1"
      class="row justify-center q-mt-lg"
    >
      <q-pagination
        v-model="currentPage"
        :max="postsStore.pagination.totalPages"
        direction-links
        boundary-links
        @update:model-value="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { usePostsStore } from '@/stores/posts'

const authStore = useAuthStore()
const postsStore = usePostsStore()
const currentPage = ref(1)

function formatDate(date: Date): string {
  return new Date(date).toLocaleDateString('ko-KR')
}

async function handlePageChange(page: number): Promise<void> {
  await postsStore.fetchPosts(page)
}

onMounted(async () => {
  await postsStore.fetchPosts()
})
</script>

<style scoped>
.post-list-view {
  max-width: 800px;
  margin: 0 auto;
}

.post-card {
  transition: all 0.3s ease;
}

.post-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.line-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
