<template>
  <div class="cashier">
    <shoppingCart class="shopping-cart-box" />
    <editShoppingCart class="edit-shopping-cart-box" />
  </div>
</template>

<script setup>
import shoppingCart from './components/shoppingCart.vue'
import editShoppingCart from './components/editShoppingCart.vue'
import { ref, reactive, onMounted } from 'vue'
import { useCashierStore } from '@/stores/cashier'

const sumStore = useCashierStore()
</script>

<style lang="scss">
.cashier {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  .shopping-cart-box {
    width: 40%;
    min-width: 340px;
    margin-right: 15px;
  }
  .edit-shopping-cart-box {
    width: 100px;
    margin-right: 15px;
  }
}
</style>
