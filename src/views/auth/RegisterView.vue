<template>
  <div class="register-view">
    <h2 class="text-h4 text-center q-mb-lg">회원가입</h2>

    <q-form @submit.prevent="handleRegister">
      <!-- 이메일 입력 -->
      <q-input
        v-model="form.email"
        filled
        type="email"
        label="이메일"
        class="q-mb-md"
        :rules="[
          (val) => !!val || '이메일은 필수입니다',
          (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || '유효한 이메일을 입력하세요',
        ]"
      />

      <!-- 이름 입력 -->
      <q-input
        v-model="form.name"
        filled
        label="이름"
        class="q-mb-md"
        :rules="[(val) => !!val || '이름은 필수입니다']"
      />

      <!-- 비밀번호 입력 -->
      <q-input
        v-model="form.password"
        filled
        type="password"
        label="비밀번호"
        class="q-mb-md"
        :rules="[
          (val) => !!val || '비밀번호는 필수입니다',
          (val) => val.length >= 6 || '비밀번호는 최소 6자 이상이어야 합니다',
        ]"
      />

      <!-- 비밀번호 확인 입력 -->
      <q-input
        v-model="form.passwordConfirm"
        filled
        type="password"
        label="비밀번호 확인"
        class="q-mb-lg"
        :rules="[
          (val) => !!val || '비밀번호 확인은 필수입니다',
          (val) => val === form.password || '비밀번호가 일치하지 않습니다',
        ]"
      />

      <!-- 회원가입 버튼 -->
      <q-btn
        unelevated
        size="lg"
        color="primary"
        label="회원가입"
        type="submit"
        class="full-width"
        :loading="authStore.isLoading"
      />
    </q-form>

    <!-- 로그인 링크 -->
    <div class="text-center q-mt-lg">
      <p>
        이미 계정이 있으신가요?
        <router-link to="/auth/login" class="text-primary">
          로그인하기
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  name: '',
  password: '',
  passwordConfirm: '',
})

async function handleRegister(): Promise<void> {
  try {
    await authStore.register(form)
    router.push({ name: 'home' })
  } catch {
    // 에러는 스토어에서 처리됨
  }
}
</script>

<style scoped>
.register-view {
  width: 100%;
}

a {
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
