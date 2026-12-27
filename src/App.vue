<script setup>
import { RouterView } from 'vue-router'
import TheHeader from './components/TheHeader.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <TheHeader />

  <!-- Vokser og udfylder pladsen mellem header og footer -->
  <div class="page-content">
    <RouterView />
  </div>

  <TheFooter />
</template>

<style scoped></style>
