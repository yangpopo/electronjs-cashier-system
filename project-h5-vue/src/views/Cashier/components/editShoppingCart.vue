<template>
  <div class="edit-shopping-cart">
    <div class="title">操作</div>
  </div>
</template>

<script setup>
import shoppingCartGoods from './shoppingCartGoods.vue'
import { ref, reactive, onMounted } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()
</script>

<style lang="scss">
.edit-shopping-cart {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background-color: var(--page-main-color);
  border-radius: var(--border-radius);
  padding: 10px;
  .title {
    font-size: 23px;
    font-weight: bold;
    text-align: center;
    position: relative;
    z-index: 1;
    display: block;
    width: min-content;
    margin: 0 auto;
    white-space: nowrap;
    margin-bottom: 10px;
    &:before {
      content: '';
      position: absolute;
      width: 100%;
      height: 8px;
      background-color: var(--default-background-color);
      bottom: 0;
      left: 0;
      z-index: -1;
    }
  }
}
</style>
