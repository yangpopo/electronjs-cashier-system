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

    <editShoppingCartPopup ref="weightModifyOptionPopup" title="数量">
      <weightModifyOption @complete="weightModifyComplete" />
    </editShoppingCartPopup>

    <editShoppingCartPopup ref="priceAdjustmentOptionPopup" title="改价/打折">
      <priceAdjustmentOption @complete="priceAdjustmentComplete" />
    </editShoppingCartPopup>

    <editShoppingCartPopup ref="couponOptionPopup" title="优惠券">
      <couponOption @complete="couponComplete" />
    </editShoppingCartPopup>
  </div>
</template>

<script setup>
import editShoppingCartPopup from '@/components/editShoppingCartPopup.vue'
import weightModifyOption from './weightModifyOption.vue' // 重量数量修改选项组件
import priceAdjustmentOption from './priceAdjustmentOption.vue' // 改价/打折选项组件
import couponOption from './couponOption.vue' // 优惠券选项组件

import { ref, reactive, onMounted } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const currentEditOption = ref(null) // 当前选中的操作

const weightModifyOptionPopup = ref(null) // 重量数量修改选项弹窗
const priceAdjustmentOptionPopup = ref(null) // 重量数量修改选项弹窗
const couponOptionPopup = ref(null) // 优惠券选项弹窗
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
  }
  currentEditOption.value = data
}

const closeAllPopup = () => {
  weightModifyOptionPopup.value.isShow = false
  priceAdjustmentOptionPopup.value.isShow = false
  couponOptionPopup.value.isShow = false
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
</style>
