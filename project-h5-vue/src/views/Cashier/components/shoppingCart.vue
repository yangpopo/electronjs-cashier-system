<template>
  <div class="shopping-cart">
    <div class="member">
      <img class="member-icon" src="@/assets/image/cashier/member-icon.png" alt="" />
      <span class="title">会员:</span>
      <div class="input-box">
        <input class="input-obj" type="text" placeholder="请输入会员号" maxlength="30" />
        <img class="scan-icon" src="@/assets/image/cashier/scan-icon.png" alt="" />
      </div>
    </div>
    <div class="list-title">
      <div class="name">序号/商品名称</div>
      <div class="number">单价*数量/单位</div>
      <div class="subtotal">小计</div>
    </div>
    <div class="list-box">
      <shoppingCartGoods
        :index="index"
        v-for="(item, index) in 10"
        :key="item.id"
      ></shoppingCartGoods>
    </div>
    <div class="count-box">
      <dl class="price-total">
        <dt>共计5件，合计￥<em>50.83</em></dt>
        <dd>优惠减:<span class="price">￥0.00</span><span class="details-but">明细</span></dd>
      </dl>
      <div class="settlement-but" @click="checkout">结账(Ent)</div>
    </div>
    <shoppingCartPaymentPopup
      ref="shoppingCartPaymentPopupRef"
      @cancel="paymentCancel"
      @closePopup="closeShoppingCartPaymentPopup"
    />
  </div>
</template>

<script setup>
import shoppingCartGoods from '@/components/shoppingCartGoods.vue'
import shoppingCartPaymentPopup from './shoppingCartPaymentPopup.vue'
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const cashierStore = useCashierStore()

const shoppingCartPaymentPopupRef = ref(null)
const eventKey = (event) => {
  if (event.key === 'Enter') {
    event.preventDefault()
    console.log('结账', cashierStore.settlementButEnt)
    if (!cashierStore.settlementButEnt) {
      return
    }
    if (!shoppingCartPaymentPopupRef.value.isShow) {
      shoppingCartPaymentPopupRef.value.isShow = true
      window.removeEventListener('keydown', eventKey)
    }
  }
}

const checkout = () => {
  shoppingCartPaymentPopupRef.value.isShow = true
}

// 支付弹窗关闭-->重新监听键盘事件
const closeShoppingCartPaymentPopup = () => {
  window.addEventListener('keydown', eventKey)
}
onMounted(() => {
  window.addEventListener('keydown', eventKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', eventKey)
})

const paymentCancel = () => {
  shoppingCartPaymentPopupRef.value.isShow = false
}
</script>

<style lang="scss" scoped>
.shopping-cart {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background-color: var(--page-main-color);
  border-radius: var(--border-radius);

  .member {
    width: 100%;
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    box-sizing: border-box;
    padding: 12px;
    .member-icon {
      width: 30px;
      height: 30px;
      margin-right: 10px;
      flex-shrink: 0;
    }
    .title {
      font-size: 14px;
      font-family: 'MiSans-Bold';
      font-weight: bold;
      color: var(--font-increase-color);
      flex-shrink: 0;
    }
    .input-box {
      width: 100%;
      background-color: var(--default-background-grey-colour);
      border-radius: var(--border-centre-radius);
      position: relative;
      box-sizing: border-box;
      padding: 3px 40px 3px 10px;
      margin-left: 5px;
      .input-obj {
        width: 100%;
        height: 30px;
        line-height: 30px;
        border: none;
        background-color: transparent;
        font-size: 14px;
      }
      .scan-icon {
        position: absolute;
        width: 20px;
        height: 15px;
        top: 50%;
        right: 10px;
        transform: translateY(-50%);
      }
    }
  }
  .list-title {
    width: 100%;
    font-size: 12px;
    font-family: 'MiSans-Bold';
    font-weight: bold;
    display: flex;
    box-sizing: border-box;
    padding: 12px 25px 12px 15px;
    white-space: nowrap;
    user-select: none;
    .name {
      width: 55%;
      box-sizing: border-box;
    }
    .number {
      width: calc(45% - 70px);
      box-sizing: border-box;
      text-align: right;
    }
    .subtotal {
      width: 70px;
      box-sizing: border-box;
      text-align: right;
    }
  }
  .list-box {
    width: 100%;
    height: calc(100% - 200px);
    overflow-y: auto;
    box-sizing: border-box;
    margin-bottom: 10px;
    user-select: none;
  }
  .count-box {
    width: calc(100% - 30px);
    margin: 0 auto;
    background-color: var(--default-background-baby-blue);
    border: 1px solid var(--border-activation-color);
    box-sizing: border-box;
    padding: 10px 10px 10px 25px;
    border-radius: 50px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .price-total {
      dt {
        font-size: 14px;
        font-family: 'MiSans-Bold';
        font-weight: bold;
        color: var(--font-increase-color);
        margin-bottom: 5px;
        em {
          font-size: 20px;
          font-family: 'MiSans-Bold';
          font-weight: bold;
          font-style: normal;
        }
      }
      dd {
        display: flex;
        align-items: center;
        font-size: 12px;
        .price {
          color: var(--warn-color);
          font-family: 'MiSans-Bold';
          font-weight: bold;
        }
        .details-but {
          margin-left: 10px;
          color: var(--font-activation-color);
        }
      }
    }
    .settlement-but {
      color: var(--font-reverse-color);
      background-color: var(--default-background-color);
      font-size: 16px;
      box-sizing: border-box;
      padding: 0 10px;
      height: 45px;
      line-height: 45px;
      border-radius: 50px;
      cursor: pointer;
      user-select: none;
    }
  }
}
</style>
