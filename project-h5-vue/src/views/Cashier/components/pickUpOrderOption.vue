<template>
  <div class="pickup-order-option">
    <div class="pickup-order-list">
      <div
        class="pickup-order-item"
        :class="{ selected: currentPickupOrderIndex == index }"
        v-for="(item, index) in 10"
        :key="item"
        @click="pickupOrderSelected(index)"
      >
        <div class="index-tag">{{ item }}</div>
        <div class="code-box">
          <div class="code">564654</div>
          <div class="quantity">55</div>
        </div>
        <ul class="container">
          <li><span class="title">挂单时间</span><span class="value">2025-05-26</span></li>
          <li><span class="title">会员卡号</span><span class="value">HYKH1234525124</span></li>
          <li><span class="title">营业员</span><span class="value">刘小二</span></li>
          <li><span class="title">备注</span><span class="value">无备注信息</span></li>
        </ul>
      </div>
    </div>
    <div class="pickup-order-details"></div>
  </div>
  <div class="operate-box">54545454</div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const weightValue = ref('') // 重量值

const emit = defineEmits(['complete'])

const currentPickupOrderIndex = ref(0) // 当前选中的挂单索引
const pickupOrderSelected = (index) => {
  currentPickupOrderIndex.value = index
}
</script>

<style lang="scss" scoped>
.pickup-order-option {
  width: 100%;
  height: calc(100% - 60px);
  box-sizing: border-box;
  display: flex;
  justify-content: flex-start;
  align-items: stretch;
  overflow-y: auto;
  margin-bottom: 10px;
  .pickup-order-list {
    width: 280px;
    margin-right: 10px;
    .pickup-order-item {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid var(--border-default-color);
      padding: 0 10px 10px 10px;
      position: relative;
      border-radius: var(--border-centre-radius);
      margin-bottom: 10px;
      &.selected {
        background-color: var(--default-background-light-colour);
        border: 1px solid var(--border-activation-color);
      }
      .index-tag {
        width: 40px;
        height: 25px;
        position: absolute;
        top: 0;
        left: 0;
        border-radius: var(--border-centre-radius) 0 0 0;
        background-color: var(--default-background-color);
        color: var(--font-reverse-color);
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 14px;
      }
      .code-box {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        box-sizing: border-box;
        padding: 5px 0 5px 35px;
        .code {
          font-size: 14px;
        }
        .quantity {
          font-size: 14px;
          font-weight: bold;
          color: var(--warn-color);
        }
      }
      .container {
        width: 100%;
        li {
          box-sizing: border-box;
          padding: 3px 0;
          font-size: 12px;
          display: flex;
          .title {
            width: 50px;
            color: var(--font-increase-color);
            margin-right: 10px;
            flex-shrink: 0;
          }
          .value {
            color: var(--font-light-colour);
            word-break: break-all;
          }
        }
      }
    }
  }
  .pickup-order-details {
    width: calc(100% - 310px);
  }
}
</style>
