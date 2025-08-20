<template>
  <Teleport to="body" v-if="isShow">
    <div class="shopping-cart-payment-popup">
      <div class="popup-box">
        <div class="order-details">
          <div class="details-title">结账</div>
          <div class="payment-title">
            <span class="title">支付方式</span>
            <span class="setup-but"
              ><el-icon class="setup-icon" size="14"><Setting /></el-icon>设置
            </span>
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
          <el-table class="details-table" :data="tableData">
            <el-table-column type="index" width="80" label="序号" align="center" />
            <el-table-column prop="date" label="付款方式" align="center" />
            <el-table-column prop="name" label="付款金额" width="120" align="center" />
          </el-table>

          <div class="configuration-option">
            <div class="cancel" @click="paymentCancel">
              <img class="cancel-icon" src="@/assets/image/cashier/cancel-return-icon.png" alt="" />
              取消(Esc)
            </div>
            <div class="option">
              <el-switch class="print-invoice-switch" v-model="isPrintInvoice" size="small" />
              打印小票单
            </div>
          </div>
        </div>
        <div class="price-details">
          <div class="total-box">
            <dl class="quantity">
              <dt>商品数量</dt>
              <dd>5份</dd>
            </dl>
            <dl class="amount">
              <dt>应收金额</dt>
              <dd>￥50.83</dd>
            </dl>
          </div>
          <titleInput title="待收金额" class="title-input" :readonly="true" />
          <titleInput title="付款金额" class="title-input" v-model="paymentAmount" />
          <titleInput title="找零金额" class="title-input" :readonly="true" />
          <div class="type-title">抹零方式</div>
          <div class="option-box">
            <div
              class="option-item"
              :class="{ selected: zeroingType == 'dime' }"
              @click="switchZeroingType('dime')"
            >
              抹零到角
            </div>
            <div
              class="option-item"
              :class="{ selected: zeroingType == '5cents' }"
              @click="switchZeroingType('5cents')"
            >
              抹零到5角
            </div>
            <div
              class="option-item"
              :class="{ selected: zeroingType == 'chief' }"
              @click="switchZeroingType('chief')"
            >
              抹零到元
            </div>
          </div>
          <div class="type-title">打折方式</div>
          <div class="option-box">
            <div
              class="option-item"
              :class="{ selected: discountType == 'whole' }"
              @click="switchDiscountType('whole')"
            >
              整单打折
            </div>
            <div
              class="option-item"
              :class="{ selected: discountType == 'free' }"
              @click="switchDiscountType('free')"
            >
              免单
            </div>
          </div>
          <div class="dividing-line"></div>
          <numeralKeypad
            :customizeKeypadData="customizeKeypadData"
            confirmText="结算Ent"
            @execute="numeralKeypadExecute"
            @complete="completeInpstAmount"
            v-model="paymentAmount"
          />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import titleInput from '@/components/titleInput.vue'
import numeralKeypad from '@/components/numeralKeypad.vue'
import { ref, reactive, defineExpose, defineEmits, watch } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const emit = defineEmits(['cancel', 'complete', 'closePopup'])

const isShow = ref(false)
defineExpose({ isShow })

watch(
  () => isShow.value,
  (newVal) => {
    if (newVal) {
      window.addEventListener('keydown', eventKey)
    } else {
      window.removeEventListener('keydown', eventKey)
      emit('closePopup')
    }
  },
)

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
  if (event.key === 'Escape') {
    event.preventDefault()
    paymentCancel()
  }
}

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
]

const isPrintInvoice = ref(true) // 是否打印发票

const paymentCancel = () => {
  emit('cancel')
}

const zeroingType = ref('dime') // 抹零方式
const switchZeroingType = (data) => {
  zeroingType.value = data
}
const discountType = ref('whole') // 打折方式
const switchDiscountType = (data) => {
  discountType.value = data
}

const customizeKeypadData = reactive([
  {
    keyValue: '￥10',
    keyName: '￥10',
    column: 'auto',
    row: 'auto',
    execute: 'keypad10',
  },
  {
    keyValue: '￥20',
    keyName: '￥20',
    column: 'auto',
    row: 'auto',
    execute: 'keypad20',
  },
  {
    keyValue: '￥50',
    keyName: '￥50',
    column: 'auto',
    row: 'auto',
    execute: 'keypad50',
  },
  {
    keyValue: '￥100',
    keyName: '￥100',
    column: 'auto',
    row: 'auto',
    execute: 'keypad100',
  },
])

const paymentAmount = ref(0) // 支付金额

const numeralKeypadExecute = (data) => {
  if (data == 'keypad10') {
    paymentAmount.value = 10
  } else if (data == 'keypad20') {
    paymentAmount.value = 20
  } else if (data == 'keypad50') {
    paymentAmount.value = 50
  } else if (data == 'keypad100') {
    paymentAmount.value = 100
  }
}

const completeInpstAmount = (val) => {
  console.log(val, '*-*-*-*-')
}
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
      width: 60%;
      height: 100%;
      background-color: var(--default-background-baby-blue);
      box-sizing: border-box;
      padding: 15px;

      .details-title {
        font-size: 16px;
        font-family: 'MiSans-Bold';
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
        margin-bottom: 15px;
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
      .details-table {
        width: 100%;
        height: calc(100% - 350px);
        overflow-y: auto;
        border-radius: var(--border-big-radius);
        margin-bottom: 10px;
      }
      :deep(.el-table th.el-table__cell) {
        color: var(--font-increase-color);
        border-bottom: none;
      }
      :deep(.el-table td.el-table__cell, .el-table th.el-table__cell.is-leaf) {
        border-bottom: none;
      }
      :deep(.el-table--fit .el-table__inner-wrapper:before) {
        display: none;
      }
      .configuration-option {
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        padding-top: 10px;
        .cancel {
          display: flex;
          align-items: center;
          font-size: 14px;
          cursor: pointer;
          user-select: none;
          .cancel-icon {
            width: 16px;
            height: 16px;
            margin-right: 5px;
          }
        }
        .option {
          display: flex;
          align-items: center;
          .print-invoice-switch {
            margin-right: 5px;
          }
        }
      }
    }
    .price-details {
      width: 40%;
      background-color: var(--page-main-color);
      box-sizing: border-box;
      padding: 8px;
      .total-box {
        width: 100%;
        box-sizing: border-box;
        background-color: var(--default-background-light-colour);
        padding: 15px 0;
        border-radius: var(--border-big-radius);
        display: flex;
        justify-content: space-around;
        position: relative;
        margin-bottom: 10px;
        &:before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 1px;
          height: 80%;
          background-color: var(--default-background-color);
        }
        dl {
          width: 50%;
          text-align: center;
          dt {
            font-size: 16px;
            margin-bottom: 10px;
          }
          dd {
            font-size: 23px;
            font-family: 'MiSans-Bold';
            font-weight: bold;
          }
          &.quantity {
            dd {
              color: var(--font-activation-color);
            }
          }
          &.amount {
            dd {
              color: var(--warn-color);
            }
          }
        }
      }
      .title-input {
        margin-bottom: 10px;
      }
      .type-title {
        font-size: 14px;
        color: var(--font-increase-color);
        margin-bottom: 10px;
      }
      .option-box {
        width: 100%;
        display: grid;
        grid-template-columns: calc(33.333% - 10px + 10px / 3) calc(33.333% - 10px + 10px / 3) calc(
            33.333% - 10px + 10px / 3
          );
        grid-column-gap: 10px;
        grid-row-gap: 10px;
        color: var(--font-light-colour);
        margin-bottom: 10px;
        .option-item {
          background-color: var(--default-background-grey-colour);
          border-radius: var(--border-centre-radius);
          border: 1px solid var(--border-default-color);
          text-align: center;
          padding: 6px 5px;
          &.selected {
            color: var(--font-activation-color);
            border: 1px solid var(--border-activation-color);
            background-color: var(--default-background-light-colour);
          }
          cursor: pointer;
          user-select: none;
        }
      }
      .dividing-line {
        width: 100%;
        height: 5px;
        box-shadow: 0px -2px 4px rgba(42, 130, 228, 0.05);
        margin-top: 30px;
      }
    }
  }
}
</style>
