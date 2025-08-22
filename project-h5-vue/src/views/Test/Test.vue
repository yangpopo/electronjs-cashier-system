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
    <el-button type="primary" @click="checkForUpdates">{{ checkForUpdatesButData }}</el-button>
    <el-button type="primary" @click="downloadInstallationPackage">下载安装包</el-button>
    <el-button type="primary" @click="installationPackage">安装更新包</el-button>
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

const checkForUpdatesButData = ref('检查更新')
// 检查更新
const checkForUpdates = () => {
  window.electronAPI.updateAppCheckForUpdates()
}

// 下载安装包
const downloadInstallationPackage = () => {
  window.electronAPI.updateAppDownloadInstallationPackage()
}

// 安装更新包
const installationPackage = () => {
  window.electronAPI.updateAppRestartInstallApp()
}

onMounted(() => {
  try {
    window.electronAPI.pageMountedComplete() // 页面加载完成
    // 获取打印机列表
    window.electronAPI.updateAppMessage((data) => {
      if (data.type === 'checking-for-update') {
        checkForUpdatesButData.value = data.data
      } else if (data.type === 'update-available') {
        checkForUpdatesButData.value = `有可用更新:${data.data.version}`
      } else if (data.type === 'update-not-available') {
        checkForUpdatesButData.value = `没有可用更新`
      } else if (data.type === 'error') {
        checkForUpdatesButData.value = data.data
        ElMessage({
          type: 'error',
          message: data.data,
          offset: 20,
        })
      } else if (data.type === 'download-progress') {
        console.log('下载进度:', data.data)
      } else if (data.type === 'update-downloaded') {
        ElMessage({
          type: 'success',
          message: '下载完成',
          offset: 20,
        })
        console.log('下载完成:', data.data)
      }
    })
  } catch (error) {
    console.log(error)
  }
})
</script>

<style lang="scss" scoped>
.test {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}
</style>
