<template>
  <div class="edit-shopping-cart">
    <div class="title">操作</div>
    <div class="edit-list">
      <div class="weight-box">
        <div class="weight-add" @click="weightModify('add')">
          <img class="icon" src="@/assets/image/cashier/add-icon.png" alt="" />
        </div>
        <div class="weight" @click="selectedOption('weightModifyOption')">0.00</div>
        <div class="weight-sub" @click="weightModify('sub')">
          <img class="icon" src="@/assets/image/cashier/sub-icon.png" alt="" />
        </div>
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'priceAdjustmentOption' }"
        @click="selectedOption('priceAdjustmentOption')"
      >
        改价/打折
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'couponOption' }"
        @click="selectedOption('couponOption')"
      >
        优惠券
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'giftOption' }"
        @click="selectedOption('giftOption')"
      >
        赠送
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'batchOption' }"
        @click="selectedOption('batchOption')"
      >
        批次
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'deleteOption' }"
        @click="selectedOption('deleteOption')"
      >
        删除
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'wholeOrderDeleteOption' }"
        @click="selectedOption('wholeOrderDeleteOption')"
      >
        整单删除
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'registrationOption' }"
        @click="selectedOption('registrationOption')"
      >
        挂单
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'pickUpOrderOption' }"
        @click="selectedOption('pickUpOrderOption')"
      >
        取单<span class="tag">1</span>
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'returnOfGoodsOption' }"
        @click="selectedOption('returnOfGoodsOption')"
      >
        退货
      </div>
      <div
        class="edit-option-but"
        :class="{ selected: currentEditOption == 'notesOption' }"
        @click="selectedOption('notesOption')"
      >
        备注
      </div>
    </div>

    <editShoppingCartPopup
      ref="weightModifyOptionPopup"
      title="数量"
      @popupClose="initOptionSelected"
    >
      <weightModifyOption @complete="weightModifyComplete" />
    </editShoppingCartPopup>

    <editShoppingCartPopup
      ref="priceAdjustmentOptionPopup"
      title="改价/打折"
      @popupClose="initOptionSelected"
    >
      <priceAdjustmentOption @complete="priceAdjustmentComplete" />
    </editShoppingCartPopup>

    <editShoppingCartPopup ref="couponOptionPopup" title="优惠券" @popupClose="initOptionSelected">
      <couponOption @complete="couponComplete" />
    </editShoppingCartPopup>

    <editShoppingCartPopup ref="batchOptionPopup" title="批次" @popupClose="initOptionSelected">
      <batchOption />
    </editShoppingCartPopup>

    <containerPopup
      ref="pickUpOrderOptionPopup"
      containerWidth="900"
      containerHeight="600"
      @popupClose="initOptionSelected"
    >
      <template #title>
        <div class="pickup-order-title">
          <div class="title">取单</div>
          <span class="tag">x2</span>
        </div>
      </template>
      <template #extend
        ><img
          @click="printOperate"
          class="pickup-order-print-but"
          src="@/assets/image/public/printer-icon.png"
          alt=""
      /></template>
      <template #container>
        <pickUpOrderOption
          @cancel="pickUpOrderCancel"
          @delete="pickUpOrderDelete"
          @complete="pickUpOrderComplete"
        />
      </template>
    </containerPopup>
  </div>
</template>

<script setup>
import editShoppingCartPopup from '@/components/editShoppingCartPopup.vue'
import containerPopup from '@/components/containerPopup.vue'
import weightModifyOption from './weightModifyOption.vue' // 重量数量修改选项组件
import priceAdjustmentOption from './priceAdjustmentOption.vue' // 改价/打折选项组件
import pickUpOrderOption from './pickUpOrderOption.vue' // 改价/打折选项组件

import couponOption from './couponOption.vue' // 优惠券选项组件
import batchOption from './batchOption.vue' // 批次选项组件

import { ref, reactive, onMounted, watch } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const currentEditOption = ref(null) // 当前选中的操作

const weightModifyOptionPopup = ref(null) // 重量数量修改选项弹窗
const priceAdjustmentOptionPopup = ref(null) // 重量数量修改选项弹窗
const couponOptionPopup = ref(null) // 优惠券选项弹窗
const batchOptionPopup = ref(null) // 优惠券选项弹窗
const pickUpOrderOptionPopup = ref(null) // 优惠券选项弹窗
// 选中操作选项
const selectedOption = (data) => {
  closeAllPopup()
  switch (data) {
    case 'weightModifyOption':
      weightModifyOptionPopup.value.isShow = true
      break
    case 'priceAdjustmentOption':
      priceAdjustmentOptionPopup.value.isShow = true
      break
    case 'couponOption':
      couponOptionPopup.value.isShow = true
      break
    case 'batchOption':
      batchOptionPopup.value.isShow = true
      break
    case 'pickUpOrderOption':
      batchOptionPopup.value.isShow = true
      break
    case 'registrationOption':
      pickUpOrderOptionPopup.value.isShow = true
      break
  }
  currentEditOption.value = data
}

const closeAllPopup = () => {
  currentEditOption.value = null
  weightModifyOptionPopup.value.isShow = false
  priceAdjustmentOptionPopup.value.isShow = false
  couponOptionPopup.value.isShow = false
  batchOptionPopup.value.isShow = false
  pickUpOrderOptionPopup.value.isShow = false
}

// 初始化选中操作选项
const initOptionSelected = () => {
  currentEditOption.value = null
}

// 修改重量
const weightModify = (type) => {
  if (type === 'add') {
    console.log('增加')
  } else {
    console.log('减少')
  }
}

const weightModifyComplete = (data) => {
  weightModifyOptionPopup.value.isShow = false
}

const priceAdjustmentComplete = (data) => {
  priceAdjustmentOptionPopup.value.isShow = false
}

const couponComplete = (data) => {
  couponOptionPopup.value.isShow = false
}

const pickUpOrderCancel = () => {
  console.log('取消')
  closeAllPopup()
}
// 取单删除操作
const pickUpOrderDelete = () => {
  console.log('删除')
  closeAllPopup()
}

// 取单完成操作
const pickUpOrderComplete = (data) => {
  console.log('完成')
  closeAllPopup()
}

// 打印功能
const printOperate = () => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Electron HTML String</title>
      <style>
        body {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .content {
          background: white;
          padding: 2rem;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
      </style>
    </head>
    <body>
      <div class="content">
        <h1>Hello from HTML String!</h1>
        <p>Window created at ${new Date().toLocaleString()}</p>
      </div>
    </body>
    </html>`
  window.electronAPI.print(htmlContent)
}
</script>

<style lang="scss" scoped>
.edit-shopping-cart {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  background-color: var(--page-main-color);
  border-radius: var(--border-radius);
  padding: 10px;
  position: relative;
  .title {
    font-size: 20px;
    font-family: 'MiSans-Bold';
    font-weight: bold;
    text-align: center;
    position: relative;
    z-index: 1;
    display: block;
    width: min-content;
    margin: 0 auto;
    white-space: nowrap;
    margin-bottom: 25px;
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
  .edit-list {
    width: 100%;
    height: calc(100% - 30px - 25px);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    z-index: 2;
  }
  .weight-box {
    width: 100%;
    cursor: pointer;
    .icon {
      width: 18px;
      height: 18px;
    }
    .weight {
      width: 100%;
      box-sizing: border-box;
      padding: 6px 6px;
      text-align: center;
      background-color: #fff;
      font-size: 14px;
      font-family: 'MiSans-Bold';
      font-weight: bold;
      user-select: none;
    }
    .weight-add {
      box-sizing: border-box;
      background-color: var(--default-background-light-colour);
      padding: 6px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: var(--border-centre-radius) var(--border-centre-radius) 0 0;
      cursor: pointer;
    }
    .weight-sub {
      box-sizing: border-box;
      background-color: var(--default-background-light-colour);
      padding: 6px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 0 0 var(--border-centre-radius) var(--border-centre-radius);
      cursor: pointer;
    }
  }
  .edit-option-but {
    cursor: pointer;
    text-align: center;
    font-size: 13px;
    border: 1px solid var(--border-default-color);
    border-radius: var(--border-centre-radius);
    padding: 7px 5px;
    color: var(--font-increase-color);
    position: relative;
    user-select: none;
    &.selected {
      background-color: var(--menu-activation-color);
      color: var(--font-reverse-color);
    }
    .tag {
      position: absolute;
      min-width: 20px;
      height: 20px;
      box-sizing: border-box;
      padding: 5px;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: var(--warn-color);
      border-radius: 20px;
      top: -5px;
      right: -8px;
      color: var(--font-activation-reverse-color);
      font-size: 12px;
      zoom: 0.75;
    }
  }
}

.pickup-order-title {
  font-size: 16px;
  display: flex;
  align-items: flex-end;
  color: var(--font-increase-color);
  .tag {
    font-size: 12px;
    font-weight: normal;
    color: var(--font-activation-color);
    margin-left: 5px;
  }
}
.pickup-order-print-but {
  width: 20px;
  height: 20px;
  cursor: pointer;
  user-select: none;
}
</style>
