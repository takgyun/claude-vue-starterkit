<template>
  <div class="not-found-view">
    <div class="container">
      <div class="text-center">
        <q-icon name="error_outline" size="120px" color="primary" />
        <h1 class="text-h3 text-weight-bold q-my-md">404</h1>
        <p class="text-h6 text-grey-7 q-mb-lg">페이지를 찾을 수 없습니다.</p>
        <p class="text-body1 text-grey-6 q-mb-xl">
          요청하신 페이지가 존재하지 않거나 삭제되었습니다.
        </p>
        <q-btn
          unelevated
          color="primary"
          label="홈으로 돌아가기"
          size="lg"
          to="/"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.not-found-view {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.container {
  text-align: center;
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}
</style>
