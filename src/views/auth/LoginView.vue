<template>
  <div class="login-view">
    <h2 class="text-h4 text-center q-mb-lg">로그인</h2>

    <q-form @submit.prevent="handleLogin">
      <!-- 이메일 입력 -->
      <q-input
        v-model="form.email"
        filled
        type="email"
        label="이메일"
        hint="test@example.com"
        class="q-mb-md"
        :rules="[
          (val) => !!val || '이메일은 필수입니다',
          (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || '유효한 이메일을 입력하세요',
        ]"
      />

      <!-- 비밀번호 입력 -->
      <q-input
        v-model="form.password"
        filled
        type="password"
        label="비밀번호"
        class="q-mb-lg"
        :rules="[(val) => !!val || '비밀번호는 필수입니다']"
      />

      <!-- 로그인 버튼 -->
      <q-btn
        unelevated
        size="lg"
        color="primary"
        label="로그인"
        type="submit"
        class="full-width"
        :loading="authStore.isLoading"
      />
    </q-form>

    <!-- 회원가입 링크 -->
    <div class="text-center q-mt-lg">
      <p>
        계정이 없으신가요?
        <router-link to="/auth/register" class="text-primary">
          회원가입하기
        </router-link>
      </p>
    </div>

    <!-- Mock 가이드 -->
    <q-banner class="q-mt-lg bg-info text-white">
      <template #avatar>
        <q-icon name="info" />
      </template>
      Mock 모드에서는 user1@example.com으로 로그인할 수 있습니다.
    </q-banner>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = reactive({
  email: 'user1@example.com',
  password: 'password123',
})

async function handleLogin(): Promise<void> {
  try {
    await authStore.login(form)
    const redirect = route.query.redirect as string
    router.push(redirect || { name: 'home' })
  } catch {
    // 에러는 스토어에서 처리됨
  }
}
</script>

<style scoped>
.login-view {
  width: 100%;
}

a {
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
