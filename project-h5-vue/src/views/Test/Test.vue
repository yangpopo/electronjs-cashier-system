<template>
  <div class="test">
    <el-image
      style="width: 300px; height: 300px"
      src="https://pic640.weishi.qq.com/rpJVRgMf7-2qgTMa5xIeu21OJjMbpvAhFK5HK.jpg"
      fit="cover"
    />
    <div><el-button type="primary" @click="saveFile">保存</el-button></div>

    <div>保存路径:{{ savePath }}</div>
    <el-image style="width: 300px; height: 300px" :src="savePath" fit="cover" />
    <img :src="savePath" alt="aaa" />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useCashierStore } from '@/stores/cashier'

const sumStore = useCashierStore()

const savePath = ref('')
const saveFile = async () => {
  try {
    const result = await window.electronAPI.downloadFile(
      'https://pic640.weishi.qq.com/rpJVRgMf7-2qgTMa5xIeu21OJjMbpvAhFK5HK.jpg',
      'filename' + new Date().getTime() + '.jpg',
    )
    if (result.status === 'success') {
      savePath.value = result.savedPath
      console.log(`文件已保存到: ${result.savedPath}`)
    } else {
      ElMessage.error('下载失败' + result.message)
      throw new Error(result.message || '下载失败')
    }
  } catch (error) {
    ElMessage.error(error.message)
    console.log(`错误: ${error.message}`)
  }
}
</script>

<style lang="scss" scoped>
.test {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}
</style>
