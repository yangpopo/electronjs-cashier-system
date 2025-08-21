import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCashierStore = defineStore('cashier', {
  state() {
    return {
      shoppingCart: [
      ], // 购物车列表
      shoppingCartCurrentGoodsIndex: 0, // 当前选中商品索引
      settlementButEnt: true, // 结账按钮回车是否启用
    }
  },
})
