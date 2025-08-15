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
  try {
    window.electronAPI.pageMountedComplete() // 页面加载完成
    // 获取打印机列表
    window.electronAPI.getPrinterList((data) => {
      console.log('printerList', data)
    })
  } catch (error) {
    console.log(error)
  }
})
</script>

<style lang="scss">
#app {
  display: flex;
  background-color: var(--page-background-color);
}
</style>
<style lang="scss" scoped>
.container {
  width: calc(100vw - 110px);
  height: 100vh;
}
.main {
  width: 100%;
  height: calc(100vh - 50px);
  box-sizing: border-box;
  padding-left: 20px;
  padding-right: 10px;
  padding-bottom: 10px;
}
</style>
