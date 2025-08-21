<template>
  <editShoppingCartPopup ref="couponOptionPopup" title="优惠券" @popupClose="initOptionSelected">
    <div class="coupon-option">
      <titleInput
        class="title-input"
        title="券码"
        :titleWidth="80"
        v-model="weightValue"
        placeholder="请输入优惠券码"
        :focus="true"
        @complete="completeInput"
      />
    </div>
  </editShoppingCartPopup>
</template>

<script setup>
import editShoppingCartPopup from '@/components/editShoppingCartPopup.vue'
import titleInput from '@/components/titleInput.vue'
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const weightValue = ref('') // 重量值
const couponOptionPopup = ref(null)
defineExpose({ couponOptionPopup })

const emit = defineEmits(['complete'])
const completeInput = (data) => {
  emit('complete', data)
}
const initOptionSelected = () => {
  emit('complete')
}
</script>

<style lang="scss" scoped>
.coupon-option {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  .operate-type {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    li {
      width: calc(33.33% - 10px);
      display: flex;
      justify-content: center;
      box-sizing: border-box;
      font-size: 14px;
      padding: 5px;
      border: 1px solid var(--border-default-color);
      border-radius: var(--border-centre-radius);
      background-color: var(--default-background-grey-colour);
      color: var(--font-light-colour);
      user-select: none;
      cursor: pointer;
      &.selected {
        border: 1px solid var(--border-activation-color);
        color: var(--font-activation-color);
        background-color: var(--default-background-light-colour);
      }
    }
  }
  .title-input {
    margin-bottom: 10px;
  }
  .numeral-keypad {
    background-color: var(--default-background-grey-colour);
    border-radius: var(--border-centre-radius);
  }
}
</style>
