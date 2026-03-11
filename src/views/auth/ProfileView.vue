<template>
  <div class="profile-view">
    <q-card class="q-mb-lg">
      <q-card-section>
        <div class="text-h6">프로필</div>
      </q-card-section>
      <q-separator />
      <q-card-section>
        <div class="q-mb-md">
          <label class="text-subtitle2">이메일</label>
          <div>{{ authStore.user?.email }}</div>
        </div>
        <div class="q-mb-md">
          <label class="text-subtitle2">이름</label>
          <div>{{ authStore.user?.name }}</div>
        </div>
        <div>
          <label class="text-subtitle2">가입일</label>
          <div>{{ formatDate(authStore.user?.createdAt) }}</div>
        </div>
      </q-card-section>
    </q-card>

    <!-- 위험 영역 -->
    <q-card class="bg-negative text-white">
      <q-card-section>
        <div class="text-h6">위험 영역</div>
      </q-card-section>
      <q-separator dark />
      <q-card-section>
        <p>계정을 삭제하면 모든 데이터가 삭제되며 복구할 수 없습니다.</p>
        <q-btn
          color="white"
          label="회원탈퇴"
          @click="handleWithdraw"
          :loading="authStore.isLoading"
        />
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const $q = useQuasar()
const authStore = useAuthStore()

function formatDate(date?: Date): string {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('ko-KR')
}

async function handleWithdraw(): Promise<void> {
  $q.dialog({
    title: '회원탈퇴',
    message: '정말로 계정을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.',
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    try {
      await authStore.withdraw()
      router.push({ name: 'login' })
    } catch {
      // 에러는 스토어에서 처리됨
    }
  })
}
</script>

<style scoped>
.profile-view {
  max-width: 500px;
  margin: 0 auto;
}
</style>
