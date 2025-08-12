<template>
  <headNavigation />
  <div class="container">
    <statusBar />
    <div class="main">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import headNavigation from '@/components/headNavigation.vue'
import statusBar from '@/components/statusBar.vue'
import { onMounted } from 'vue'

onMounted(() => {
  window.electronAPI.pageMountedComplete()
})
</script>

<style lang="scss">
#app {
  display: flex;
  background-color: var(--page-background-color);
  .container {
    width: calc(100vw - 120px);
  }
}
</style>
