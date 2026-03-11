<template>
  <q-layout view="hHh lpR fFf">
    <!-- 헤더 -->
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleDrawer"
        />
        <q-toolbar-title>Vue Starter Kit</q-toolbar-title>
        <div class="row items-center q-gutter-sm">
          <template v-if="authStore.isAuthenticated">
            <span>{{ authStore.user?.name }}</span>
            <q-btn
              flat
              dense
              label="로그아웃"
              @click="handleLogout"
            />
          </template>
          <template v-else>
            <q-btn
              flat
              dense
              label="로그인"
              to="/auth/login"
            />
            <q-btn
              flat
              dense
              label="회원가입"
              to="/auth/register"
            />
          </template>
        </div>
      </q-toolbar>
    </q-header>

    <!-- 드로어 -->
    <q-drawer
      v-model="drawer"
      side="left"
      bordered
    >
      <q-list>
        <q-item
          clickable
          tag="a"
          to="/"
          v-ripple
        >
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>홈</q-item-section>
        </q-item>

        <q-item
          clickable
          tag="a"
          to="/posts"
          v-ripple
        >
          <q-item-section avatar>
            <q-icon name="article" />
          </q-item-section>
          <q-item-section>게시판</q-item-section>
        </q-item>

        <q-separator />

        <template v-if="authStore.isAuthenticated">
          <q-item
            clickable
            tag="a"
            to="/posts/create"
            v-ripple
          >
            <q-item-section avatar>
              <q-icon name="create" />
            </q-item-section>
            <q-item-section>글쓰기</q-item-section>
          </q-item>

          <q-item
            clickable
            tag="a"
            to="/profile"
            v-ripple
          >
            <q-item-section avatar>
              <q-icon name="person" />
            </q-item-section>
            <q-item-section>프로필</q-item-section>
          </q-item>
        </template>
      </q-list>
    </q-drawer>

    <!-- 메인 콘텐츠 -->
    <q-page-container>
      <q-page class="q-pa-md">
        <RouterView />
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const drawer = ref(false)

function toggleDrawer(): void {
  drawer.value = !drawer.value
}

async function handleLogout(): Promise<void> {
  await authStore.logout()
  router.push({ name: 'login' })
}
</script>
