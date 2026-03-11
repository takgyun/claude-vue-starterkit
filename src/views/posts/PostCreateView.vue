<template>
  <div class="post-create-view">
    <q-card flat bordered>
      <q-card-section>
        <div class="text-h6">
          {{ isEdit ? '게시글 수정' : '게시글 작성' }}
        </div>
      </q-card-section>
      <q-separator />
      <q-form @submit.prevent="handleSubmit">
        <q-card-section>
          <!-- 제목 입력 -->
          <q-input
            v-model="form.title"
            filled
            label="제목"
            class="q-mb-md"
            :rules="[(val) => !!val || '제목은 필수입니다']"
          />

          <!-- 내용 입력 -->
          <q-input
            v-model="form.content"
            filled
            type="textarea"
            label="내용"
            rows="15"
            :rules="[(val) => !!val || '내용은 필수입니다']"
          />
        </q-card-section>
        <q-separator />
        <q-card-section class="row justify-end q-gutter-sm">
          <q-btn
            flat
            label="취소"
            @click="handleCancel"
          />
          <q-btn
            unelevated
            color="primary"
            :label="isEdit ? '수정' : '작성'"
            type="submit"
            :loading="postsStore.isLoading"
          />
        </q-card-section>
      </q-form>
    </q-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePostsStore } from '@/stores/posts'

const route = useRoute()
const router = useRouter()
const postsStore = usePostsStore()

const isEdit = computed(() => route.name === 'postEdit')
const postId = computed(() => route.params.id as string)

const form = reactive({
  title: '',
  content: '',
})

async function handleSubmit(): Promise<void> {
  try {
    if (isEdit.value) {
      await postsStore.updatePost(postId.value, form)
      router.push({ name: 'postDetail', params: { id: postId.value } })
    } else {
      const post = await postsStore.createPost(form)
      router.push({ name: 'postDetail', params: { id: post.id } })
    }
  } catch {
    // 에러는 스토어에서 처리됨
  }
}

function handleCancel(): void {
  if (isEdit.value) {
    router.push({ name: 'postDetail', params: { id: postId.value } })
  } else {
    router.push({ name: 'postList' })
  }
}

onMounted(async () => {
  if (isEdit.value) {
    await postsStore.fetchPostDetail(postId.value)
    if (postsStore.currentPost) {
      form.title = postsStore.currentPost.title
      form.content = postsStore.currentPost.content
    }
  }
})
</script>

<style scoped>
.post-create-view {
  max-width: 800px;
  margin: 0 auto;
}
</style>
