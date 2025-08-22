<template>
  <header class="head-navigation">
    <div class="top-nav">
      <div
        class="logo-box"
        @touchstart="userMouseDown"
        @touchend="userMouseUp"
        @touchmove="userMouseMove"
      >
        <img class="logo" src="@/assets/image/public/logo.png" alt="logo" />
      </div>

      <nav class="nav-box">
        <RouterLink class="nav-item" to="/">
          <img class="default-icon" src="@/assets/image/public/cashier-00.png" alt="" />
          <img class="activation-icon" src="@/assets/image/public/cashier-01.png" alt="" />
          收银</RouterLink
        >
        <RouterLink class="nav-item" to="/TransactionRecord">
          <img class="default-icon" src="@/assets/image/public/backend-00.png" alt="" />
          <img class="activation-icon" src="@/assets/image/public/backend-01.png" alt="" />
          查交易</RouterLink
        >
        <RouterLink class="nav-item" to="/ShiftHandover">
          <img class="default-icon" src="@/assets/image/public/shift-handover-00.png" alt="" />
          <img class="activation-icon" src="@/assets/image/public/shift-handover-01.png" alt="" />
          交班</RouterLink
        >
        <RouterLink class="nav-item" to="/Test">
          <img class="default-icon" src="@/assets/image/public/setup-00.png" alt="" />
          <img class="activation-icon" src="@/assets/image/public/setup-01.png" alt="" />
          设置</RouterLink
        >
        <RouterLink class="nav-item" to="/r">
          <img class="default-icon" src="@/assets/image/public/more-00.png" alt="" />
          <img class="activation-icon" src="@/assets/image/public/more-01.png" alt="" />
          更多</RouterLink
        >
      </nav>
    </div>
    <div class="more-operate">
      <div class="operate">
        <img
          @click="openBrowser"
          class="default-icon"
          src="@/assets/image/public/backend-00.png"
          alt=""
        />
        <!-- <img class="activation-icon" src="@/assets/image/public/backend-01.png" alt="" /> -->
        后台
      </div>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { ref, reactive } from 'vue'
import { mouseDown, mouseUp, mouseMove } from '@/public/index.js'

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

// 打开浏览器
const openBrowser = () => {
  window.electronAPI.openBrowser('https://www.baidu.com/')
}
</script>

<style lang="scss" scoped>
.head-navigation {
  width: 110px;
  height: 100vh;
  box-sizing: border-box;
  padding: 0 5px 15px 5px;
  background-color: var(--page-main-color);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  user-select: none;
  .top-nav {
    display: flex;
    flex-direction: column;
    width: 100%;
    .logo-box {
      width: 100%;
      box-sizing: border-box;
      padding-top: 15px;
      .logo {
        width: 70px;
        height: 50px;
        margin: 0 auto 20px auto;
        pointer-events: all;
        display: block;
      }
    }

    .nav-box {
      width: calc(100% - 30px);
      display: flex;
      flex-direction: column;
      margin: 0 auto;
      .nav-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        box-sizing: border-box;
        padding: 10px;
        border-radius: 5px;
        position: relative;
        font-size: 14px;
        margin-bottom: 5px;
        &:hover {
          text-decoration: none;
          background-color: var(--default-background-light-colour);
        }
        .activation-icon {
          display: none;
        }
        &.router-link-active {
          background-color: var(--menu-activation-color);
          color: #fff;
          &:before {
            content: '';
            position: absolute;
            top: 50%;
            right: -5px;
            width: 10px;
            height: 10px;
            background-color: var(--menu-activation-color);
            transform: translateY(-50%) rotate(45deg);
            z-index: 0;
          }
          .default-icon {
            display: none;
          }
          .activation-icon {
            display: block;
          }
        }
        .default-icon,
        .activation-icon {
          width: 25px;
          height: 25px;
          margin-bottom: 5px;
        }
      }
    }
  }
  .more-operate {
    display: flex;
    flex-direction: column;
    .operate {
      display: flex;
      flex-direction: column;
      align-items: center;
      box-sizing: border-box;
      padding: 10px;
      position: relative;
      font-size: 14px;
      cursor: pointer;
      .default-icon,
      .activation-icon {
        width: 30px;
        height: 30px;
        display: block;
        margin-bottom: 10px;
      }
    }
  }
}
</style>
