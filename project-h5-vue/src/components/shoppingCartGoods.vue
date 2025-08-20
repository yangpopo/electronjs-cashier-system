<template>
  <div
    class="shopping-cart-goods"
    :class="{ selected: sumStore.shoppingCartCurrentGoodsIndex == props.index }"
    @click="selectedCurrentGoods"
  >
    <div class="goods-title">
      <span class="index">{{ indexCovering(props.index + 1) }}</span>
      <div class="name">序号/商品名称</div>
      <div class="number">18*1.5<span class="unit">kg</span></div>
      <div class="subtotal">0.5</div>
      <span class="gift-tag">赠</span>
    </div>
    <ul class="goods-details-list">
      <li v-for="value in 2" :key="value">
        <span>2025-02-12</span>
        <span>0.20</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, reactive, defineProps } from 'vue'
import { stringCovering } from '@/public/index'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const props = defineProps(['index', 'goodsData'])

// 序号补0
const indexCovering = (data, coveringStr = '0') => {
  return stringCovering(data, 2, coveringStr)
}

const selectedCurrentGoods = () => {
  sumStore.shoppingCartCurrentGoodsIndex = props.index
}
</script>

<style lang="scss" scoped>
.shopping-cart-goods {
  width: 100%;
  box-sizing: border-box;
  padding: 0 25px 15px 15px;
  background-color: var(--page-main-color);
  border-bottom: 1px solid var(--border-default-color);
  &.selected {
    background-color: var(--default-background-light-colour);
  }
  .goods-title {
    width: 100%;
    font-size: 14px;
    font-family: 'MiSans-Bold';
    font-weight: bold;
    display: flex;
    box-sizing: border-box;
    padding: 12px 0;
    position: relative;
    .index {
      width: 20px;
      box-sizing: border-box;
      text-align: right;
      margin-right: 10px;
      flex-shrink: 0;
    }
    .name {
      width: 55%;
      box-sizing: border-box;
      white-space: nowrap; /* 不换行 */
      overflow: hidden; /* 隐藏超出的内容 */
      text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
    }
    .number {
      width: calc(45% - 70px);
      box-sizing: border-box;
      text-align: right;
      display: flex;
      justify-content: flex-end;
      align-items: flex-end;
      flex-shrink: 0;
      .unit {
        margin-left: 5px;
        font-size: 12px;
        font-weight: normal;
        color: #000;
        background-color: var(--default-background-grey-colour);
        box-sizing: border-box;
        padding: 3px 5px;
        border-radius: var(--border-small-radius);
        zoom: 0.8;
      }
    }
    .subtotal {
      width: 70px;
      box-sizing: border-box;
      text-align: right;
      flex-shrink: 0;
    }
    .gift-tag {
      position: absolute;
      background-color: var(--warn-color);
      box-sizing: border-box;
      color: var(--font-reverse-color);
      border-radius: var(--border-small-radius);
      font-size: 12px;
      font-weight: normal;
      width: 20px;
      height: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      zoom: 0.7;
      top: 20px;
      right: -25px;
    }
  }
  .goods-details-list {
    width: calc(55% + 45% - 70px - 30px);
    margin-left: 30px;
    box-sizing: border-box;
    padding: 5px 10px;
    border-radius: var(--border-centre-radius);
    background-color: var(--default-background-grey-colour);
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 12px;
      color: var(--font-default-color);
      box-sizing: border-box;
      padding: 5px 0;
    }
  }
}
</style>
