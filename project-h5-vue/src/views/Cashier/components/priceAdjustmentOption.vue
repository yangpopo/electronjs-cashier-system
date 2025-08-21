<template>
  <editShoppingCartPopup
    ref="priceAdjustmentOptionPopup"
    title="改价/打折"
    @popupClose="initOptionSelected"
  >
    <div class="price-adjustment-option">
      <ul class="operate-type">
        <li :class="{ selected: operateType == 'unitPrice' }" @click="operateType = 'unitPrice'">
          改单价(F1)
        </li>
        <li :class="{ selected: operateType == 'discount' }" @click="operateType = 'discount'">
          改折扣(F2)
        </li>
        <li :class="{ selected: operateType == 'subtotal' }" @click="operateType = 'subtotal'">
          改小计(F3)
        </li>
      </ul>
      <titleInput
        class="title-input"
        title="单价"
        :titleWidth="80"
        v-model="weightValue"
        :readonly="operateType !== 'unitPrice'"
        :focus="operateType === 'unitPrice'"
      />
      <titleInput
        class="title-input"
        title="折扣"
        :titleWidth="80"
        v-model="weightValue"
        :readonly="operateType !== 'discount'"
        :focus="operateType === 'discount'"
      />
      <titleInput
        class="title-input"
        title="小计"
        :titleWidth="80"
        v-model="weightValue"
        :readonly="operateType !== 'subtotal'"
        :focus="operateType === 'subtotal'"
      />
      <numeralKeypad class="numeral-keypad" v-model="weightValue" @complete="completeInput" />
    </div>
  </editShoppingCartPopup>
</template>

<script setup>
import editShoppingCartPopup from '@/components/editShoppingCartPopup.vue'
import titleInput from '@/components/titleInput.vue'
import numeralKeypad from '@/components/numeralKeypad.vue'
import { ref, reactive, onMounted, onBeforeUnmount, watchEffect } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const weightValue = ref(0) // 重量值

const emit = defineEmits(['complete'])
const completeInput = (data) => {
  emit('complete', data)
}
const initOptionSelected = () => {
  emit('complete')
}
const operateType = ref('unitPrice')

const eventKey = (event) => {
  if (event.key === 'F1') {
    event.preventDefault()
    operateType.value = 'unitPrice'
  }
  if (event.key === 'F2') {
    event.preventDefault()
    operateType.value = 'discount'
  }
  if (event.key === 'F3') {
    event.preventDefault()
    operateType.value = 'subtotal'
  }
}

const priceAdjustmentOptionPopup = ref(null)
defineExpose({ priceAdjustmentOptionPopup })

watchEffect(() => {
  if (priceAdjustmentOptionPopup.value?.isShow) {
    window.addEventListener('keydown', eventKey)
  } else {
    window.removeEventListener('keydown', eventKey)
  }
})
onMounted(() => {})
onBeforeUnmount(() => {})
</script>

<style lang="scss" scoped>
.price-adjustment-option {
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
