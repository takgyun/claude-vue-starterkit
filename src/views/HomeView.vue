<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <div class="home-view">
    <div class="hero q-mb-lg">
      <h1 class="text-h3 text-weight-bold q-mb-md">Vue3 + Quasar 스타터킷</h1>
      <p class="text-body1 text-grey-7">
        Vue3, Quasar, TypeScript로 구축한 완성도 높은 웹 애플리케이션 스타터킷입니다.
      </p>
    </div>

    <!-- 미인증 사용자 -->
    <div v-if="!authStore.isAuthenticated" class="q-mb-lg">
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-6">
          <q-card flat bordered class="card">
            <q-card-section>
              <q-icon name="person_add" size="lg" color="primary" />
            </q-card-section>
            <q-card-section>
              <div class="text-h6">새로운 계정 생성</div>
              <p>새로운 계정을 만들고 커뮤니티에 참여하세요.</p>
            </q-card-section>
            <q-card-section>
              <q-btn
                unelevated
                color="primary"
                label="회원가입"
                class="full-width"
                to="/auth/register"
              />
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-md-6">
          <q-card flat bordered class="card">
            <q-card-section>
              <q-icon name="login" size="lg" color="primary" />
            </q-card-section>
            <q-card-section>
              <div class="text-h6">기존 계정으로 로그인</div>
              <p>기존 계정으로 로그인하여 시작하세요.</p>
            </q-card-section>
            <q-card-section>
              <q-btn
                unelevated
                color="primary"
                label="로그인"
                class="full-width"
                to="/auth/login"
              />
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>

    <!-- 인증된 사용자 -->
    <div v-else class="q-mb-lg">
      <div class="row q-col-gutter-md">
        <div class="col-12 col-md-4">
          <q-card flat bordered class="card">
            <q-card-section>
              <q-icon name="article" size="lg" color="primary" />
            </q-card-section>
            <q-card-section>
              <div class="text-h6">게시판</div>
              <p>다른 사용자의 글을 읽고 댓글을 남겨보세요.</p>
            </q-card-section>
            <q-card-section>
              <q-btn
                unelevated
                color="primary"
                label="게시판 가기"
                class="full-width"
                to="/posts"
              />
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-md-4">
          <q-card flat bordered class="card">
            <q-card-section>
              <q-icon name="create" size="lg" color="primary" />
            </q-card-section>
            <q-card-section>
              <div class="text-h6">글쓰기</div>
              <p>자신의 생각과 경험을 공유해보세요.</p>
            </q-card-section>
            <q-card-section>
              <q-btn
                unelevated
                color="primary"
                label="글 작성"
                class="full-width"
                to="/posts/create"
              />
            </q-card-section>
          </q-card>
        </div>
        <div class="col-12 col-md-4">
          <q-card flat bordered class="card">
            <q-card-section>
              <q-icon name="person" size="lg" color="primary" />
            </q-card-section>
            <q-card-section>
              <div class="text-h6">프로필</div>
              <p>계정 정보를 관리하세요.</p>
            </q-card-section>
            <q-card-section>
              <q-btn
                unelevated
                color="primary"
                label="프로필 보기"
                class="full-width"
                to="/profile"
              />
            </q-card-section>
          </q-card>
        </div>
      </div>
    </div>

    <!-- 기능 소개 -->
    <div class="q-mt-lg">
      <h2 class="text-h5 text-weight-bold q-mb-md">주요 기능</h2>
      <q-list separator>
        <q-item>
          <q-item-section avatar>
            <q-icon name="check_circle" color="positive" />
          </q-item-section>
          <q-item-section>
            <q-item-label>사용자 인증 (회원가입, 로그인, 로그아웃)</q-item-label>
          </q-item-section>
        </q-item>
        <q-item>
          <q-item-section avatar>
            <q-icon name="check_circle" color="positive" />
          </q-item-section>
          <q-item-section>
            <q-item-label>게시글 CRUD (생성, 조회, 수정, 삭제)</q-item-label>
          </q-item-section>
        </q-item>
        <q-item>
          <q-item-section avatar>
            <q-icon name="check_circle" color="positive" />
          </q-item-section>
          <q-item-section>
            <q-item-label>댓글 및 대댓글 시스템</q-item-label>
          </q-item-section>
        </q-item>
        <q-item>
          <q-item-section avatar>
            <q-icon name="check_circle" color="positive" />
          </q-item-section>
          <q-item-section>
            <q-item-label>게시글 좋아요 기능</q-item-label>
          </q-item-section>
        </q-item>
        <q-item>
          <q-item-section avatar>
            <q-icon name="check_circle" color="positive" />
          </q-item-section>
          <q-item-section>
            <q-item-label>페이지네이션</q-item-label>
          </q-item-section>
        </q-item>
        <q-item>
          <q-item-section avatar>
            <q-icon name="check_circle" color="positive" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Mock API 지원 (개발 편의성)</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
  </div>
</template>

<style scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
}

.hero {
  text-align: center;
}

.card {
  height: 100%;
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
