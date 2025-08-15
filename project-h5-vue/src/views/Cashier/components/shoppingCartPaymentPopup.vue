<template>
  <Teleport to="body" v-if="isShow">
    <div class="shopping-cart-payment-popup">
      <div class="popup-box">
        <div class="order-details">
          <div class="details-title">结账</div>
          <div class="payment-title">
            <span class="title">支付方式</span>
            <span class="setup-but"
              ><el-icon class="setup-icon" size="14"><Setting /></el-icon>设置</span
            >
          </div>
          <div class="payment-mode-list">
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F1' }"
              @click="switchPaymentMode('F1')"
            >
              <div class="name">人民币</div>
              <div class="shortcut-keys">F1</div>
            </div>
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F2' }"
              @click="switchPaymentMode('F2')"
            >
              <div class="name">移动支付</div>
              <div class="shortcut-keys">F2</div>
            </div>
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F3' }"
              @click="switchPaymentMode('F3')"
            >
              <div class="name">会员卡</div>
              <div class="shortcut-keys">F3</div>
            </div>
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F4' }"
              @click="switchPaymentMode('F4')"
            >
              <div class="name">抹零</div>
              <div class="shortcut-keys">F4</div>
            </div>
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F5' }"
              @click="switchPaymentMode('F5')"
            >
              <div class="name">银联卡</div>
              <div class="shortcut-keys">F5</div>
            </div>
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F6' }"
              @click="switchPaymentMode('F6')"
            >
              <div class="name">购物卡</div>
              <div class="shortcut-keys">F6</div>
            </div>
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F7' }"
              @click="switchPaymentMode('F7')"
            >
              <div class="name">零钱存储</div>
              <div class="shortcut-keys">F7</div>
            </div>
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F8' }"
              @click="switchPaymentMode('F8')"
            >
              <div class="name">零钱支付</div>
              <div class="shortcut-keys">F8</div>
            </div>
            <div
              class="mode-item"
              :class="{ selected: paymentMode == 'F9' }"
              @click="switchPaymentMode('F9')"
            >
              <div class="name">积分抵现</div>
              <div class="shortcut-keys">F9</div>
            </div>
          </div>
        </div>
        <div class="price-details"></div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, defineExpose } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const isShow = ref(false)

const paymentMode = ref('F1') // 支付方式

const switchPaymentMode = (mode) => {
  paymentMode.value = mode
}

const eventKey = (event) => {
  if (event.key === 'F1') {
    event.preventDefault()
    paymentMode.value = 'F1'
    console.log('人民币')
  }
  if (event.key === 'F2') {
    event.preventDefault()
    paymentMode.value = 'F2'
    console.log('移动支付')
  }
  if (event.key === 'F3') {
    event.preventDefault()
    paymentMode.value = 'F3'
    console.log('会员卡')
  }
  if (event.key === 'F4') {
    event.preventDefault()
    paymentMode.value = 'F4'
    console.log('抹零')
  }
  if (event.key === 'F5') {
    event.preventDefault()
    paymentMode.value = 'F5'
    console.log('银联卡')
  }
  if (event.key === 'F6') {
    event.preventDefault()
    paymentMode.value = 'F6'
    console.log('购物卡')
  }
  if (event.key === 'F7') {
    event.preventDefault()
    paymentMode.value = 'F7'
    console.log('零钱存储')
  }
  if (event.key === 'F8') {
    event.preventDefault()
    paymentMode.value = 'F8'
    console.log('零钱支付')
  }
  if (event.key === 'F9') {
    event.preventDefault()
    paymentMode.value = 'F9'
    console.log('积分抵现')
  }
}
onMounted(() => {
  window.addEventListener('keydown', eventKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', eventKey)
})

defineExpose({ isShow })
</script>

<style lang="scss" scoped>
.shopping-cart-payment-popup {
  width: calc(380px + 110px + 20px);
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9;
  box-sizing: border-box;
  background-color: var(--popup-background-color);
  border-radius: 0 var(--border-big-radius) var(--border-big-radius) 0;
  .popup-box {
    position: absolute;
    top: 50px;
    left: 100%;
    width: calc(100vw - (380px + 110px + 20px));
    height: calc(100vh - 50px);
    box-sizing: border-box;
    background-color: var(--page-main-color);
    display: flex;
    .order-details {
      width: 55%;
      height: 100%;
      background-color: var(--default-background-baby-blue);
      box-sizing: border-box;
      padding: 15px;
      .details-title {
        font-size: 16px;
        font-weight: bold;
        color: var(--font-increase-color);
        margin-bottom: 10px;
      }
      .payment-title {
        display: flex;
        justify-content: space-between;
        align-items: center;
        user-select: none;
        margin-bottom: 10px;
        .title {
          font-size: 14px;
          color: var(--font-increase-color);
        }
        .setup-but {
          display: flex;
          align-items: center;
          font-size: 14px;
          color: var(--font-increase-color);
          cursor: pointer;
          .setup-icon {
            margin-right: 5px;
          }
        }
      }
      .payment-mode-list {
        width: 100%;
        display: grid;
        grid-template-columns: auto auto auto;
        grid-column-gap: 10px;
        grid-row-gap: 10px;
        .mode-item {
          background-color: var(--page-main-color);
          border-radius: var(--border-centre-radius);
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 12px 10px;
          user-select: none;
          cursor: pointer;
          font-size: 16px;
          &.selected {
            background-color: var(--menu-activation-color);
            color: var(--font-activation-reverse-color);
          }
          .name {
            margin-bottom: 5px;
          }
          .shortcut-keys {
            font-size: 14px;
          }
        }
      }
    }
  }
}
</style>
