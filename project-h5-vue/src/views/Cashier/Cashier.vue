<template>
  <div class="cashier">
    <shoppingCart class="shopping-cart-box" />
    <editShoppingCart class="edit-shopping-cart-box" />
    <goodsList class="goods-list-box" />
  </div>
</template>

<script setup>
import shoppingCart from './components/shoppingCart.vue'
import editShoppingCart from './components/editShoppingCart.vue'
import goodsList from './components/goodsContainer.vue'
import { ref, reactive, onMounted } from 'vue'
import { useCashierStore } from '@/stores/cashier'

const sumStore = useCashierStore()
</script>

<style lang="scss" scoped>
.cashier {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  .shopping-cart-box {
    // width: 40%;
    width: 380px;
    margin-right: 15px;
    flex-shrink: 0;
  }
  .edit-shopping-cart-box {
    width: 90px;
    margin-right: 15px;
    flex-shrink: 0;
  }
  .goods-list-box {
    width: calc(100% - 380px - 15px - 90px - 15px);
  }
}
</style>
