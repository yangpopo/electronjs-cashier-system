<template>
  <div
    class="status-bar"
    @touchstart="userMouseDown"
    @touchend="userMouseUp"
    @touchmove="userMouseMove"
  >
    <div class="before">
      <div class="shop">
        <div class="shop-icon">
          <img class="icon" src="@/assets/image/public/shop.png" alt="shop" />
        </div>
        <span class="name">liuYY的店铺</span>
      </div>
      <div class="staff">收银员:刘小二</div>
      <div class="date">
        <div class="time">17:00</div>
        <ul class="date-info">
          <li>2025-06-12</li>
          <li>星期四</li>
        </ul>
      </div>
    </div>
    <div class="after">
      <div class="operate" @touchstart.stop @touchend.stop @touchmove.stop>
        <img
          @click="printOperate"
          class="operate-but"
          src="@/assets/image/public/printer-icon.png"
          alt=""
        />
        <img class="operate-but" src="@/assets/image/public/storage-icon.png" alt="" />
        <img class="operate-but" src="@/assets/image/public/help-icon.png" alt="" />
        <img
          class="operate-but readonly"
          :class="{ flicker: !isLine }"
          src="@/assets/image/public/network-icon.png"
          alt=""
        />
      </div>
      <div class="win-operate" @touchstart.stop @touchend.stop @touchmove.stop>
        <el-icon @click="windowMin" class="operate-icon" size="14"><SemiSelect /></el-icon>
        <el-icon @click="windowMax" class="operate-icon" size="14"><CopyDocument /></el-icon>
        <el-icon @click="windowClose" class="operate-icon" size="14"><CloseBold /></el-icon>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { mouseDown, mouseUp, mouseMove } from '@/public/index.js'

// 窗口关闭
const windowClose = () => {
  window.electronAPI.windowClose()
}

// 窗口最小化
const windowMin = () => {
  window.electronAPI.windowMin()
}

// 窗口最大化
const windowMax = () => {
  window.electronAPI.windowMax()
}

// 鼠标按下
const userMouseDown = (e) => {
  mouseDown(e)
}
// 鼠标抬起
const userMouseUp = (e) => {
  mouseUp(e)
}

// 鼠标移动
const userMouseMove = (e) => {
  mouseMove(e)
}

// 打印功能
const printOperate = () => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Electron HTML String</title>
      <style>
        body {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .content {
          background: white;
          padding: 2rem;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
      </style>
    </head>
    <body>
      <div class="content">
        <h1>Hello from HTML String!</h1>
        <p>Window created at ${new Date().toLocaleString()}</p>
      </div>
    </body>
    </html>`
  window.electronAPI.print(htmlContent)
}

// 检查网络状态
const checkNetworkStatus = () => {
  console.log('检查网络状态')
  window.electronAPI.requestNetworkStatus()
}

const isLine = ref(false) // 网络状态
// 初始化网络状态
const initNetworkState = () => {
  if (navigator.onLine) {
    isLine.value = true
  } else {
    isLine.value = false
  }
  // 监听网络状态变化
  window.addEventListener('online', () => {
    isLine.value = true
  })

  window.addEventListener('offline', () => {
    isLine.value = false
  })
}

onMounted(() => {
  initNetworkState()
})
</script>

<style lang="scss" scoped>
.status-bar {
  width: 100%;
  height: 50px;
  box-sizing: border-box;
  padding: 10px 10px 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  user-select: none;
  .before {
    width: 50%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .shop {
      display: flex;
      align-items: center;
      width: calc(33.333% - 15px);
      .shop-icon {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background-color: var(--page-main-color);
        position: relative;
        flex-shrink: 0;
        margin-right: 5px;
        .icon {
          position: absolute;
          width: 60%;
          height: 60%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
      }
      .name {
        font-size: 14px;
        font-family: 'MiSans-Bold';
        font-weight: bold;
        white-space: nowrap; /* 不换行 */
        overflow: hidden; /* 隐藏超出的内容 */
        text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
        max-width: calc(100% - 30px - 5px); /* 设置最大宽度以限制文本的显示长度 */
      }
    }
    .staff {
      display: block;
      font-size: 14px;
      font-family: 'MiSans-Bold';
      font-weight: bold;
      white-space: nowrap; /* 不换行 */
      overflow: hidden; /* 隐藏超出的内容 */
      text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
      max-width: calc(33.333% - 15px);
    }
    .date {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      margin-right: -15%;
      flex-shrink: 0;
      .time {
        font-size: 14px;
        font-family: 'MiSans-Bold';
        font-weight: bold;
        margin-right: 5px;
        white-space: nowrap; /* 不换行 */
      }
      .date-info {
        font-size: 12px;
        font-weight: normal;
        zoom: 0.65;
        li {
          white-space: nowrap; /* 不换行 */
        }
      }
    }
  }
  .after {
    width: 50%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    .operate {
      display: flex;
      margin-right: 20px;
      .operate-but {
        width: 15px;
        height: 15px;
        margin-left: 20px;
        cursor: pointer;
        &.readonly {
          cursor: auto;
        }
        &.flicker {
          animation: flicker 0.8s infinite;
          @keyframes flicker {
            0% {
              opacity: 1;
            }
            50% {
              opacity: 0.2;
            }
            100% {
              opacity: 1;
            }
          }
        }
      }
    }
    .win-operate {
      display: flex;
      .operate-icon {
        margin-left: 15px;
        cursor: pointer;
      }
    }
  }
}
</style>
