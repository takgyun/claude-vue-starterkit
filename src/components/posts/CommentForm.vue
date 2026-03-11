<template>
  <q-card flat class="bg-grey-1">
    <q-card-section>
      <q-form @submit.prevent="handleSubmit">
        <q-input
          v-model="content"
          filled
          type="textarea"
          :label="parentCommentId ? '답글 작성' : '댓글 작성'"
          rows="3"
          class="q-mb-sm"
          :rules="[(val) => !!val || '내용은 필수입니다']"
        />
        <div class="row justify-end q-gutter-sm">
          <q-btn
            flat
            label="취소"
            @click="handleCancel"
          />
          <q-btn
            unelevated
            color="primary"
            label="작성"
            type="submit"
            :loading="isLoading"
          />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { usePostsStore } from '@/stores/posts'

interface Props {
  postId: string
  parentCommentId?: string
}

const props = withDefaults(defineProps<Props>(), {})
const emit = defineEmits<{
  submit: []
}>()

const postsStore = usePostsStore()
const content = ref('')
const isLoading = ref(false)

async function handleSubmit(): Promise<void> {
  isLoading.value = true
  try {
    await postsStore.createComment(
      props.postId,
      content.value,
      props.parentCommentId
    )
    content.value = ''
    emit('submit')
  } catch {
    // 에러는 스토어에서 처리됨
  } finally {
    isLoading.value = false
  }
}

function handleCancel(): void {
  content.value = ''
  emit('submit')
}
</script>

<style scoped>
</style>
