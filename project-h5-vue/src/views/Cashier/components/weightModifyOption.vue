<template>
  <editShoppingCartPopup
    ref="weightModifyOptionPopup"
    title="数量"
    @popupClose="initOptionSelected"
  >
    <div class="weight-modify-option">
      <titleInput class="title-input" title="数量" :titleWidth="80" v-model="weightValue" />
      <numeralKeypad class="numeral-keypad" v-model="weightValue" @complete="completeInput" />
    </div>
  </editShoppingCartPopup>
</template>

<script setup>
import editShoppingCartPopup from '@/components/editShoppingCartPopup.vue'
import titleInput from '@/components/titleInput.vue'
import numeralKeypad from '@/components/numeralKeypad.vue'
import { ref, reactive, watch } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const weightModifyOptionPopup = ref(null) // 重量数量修改选项弹窗

const weightValue = ref(0) // 重量值

const emit = defineEmits(['complete'])
const completeInput = (data) => {
  emit('complete', data)
}
const initOptionSelected = () => {
  emit('complete')
}
defineExpose({ weightModifyOptionPopup })
</script>

<style lang="scss" scoped>
.weight-modify-option {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  .title-input {
    margin-bottom: 10px;
  }
  .numeral-keypad {
    background-color: var(--default-background-grey-colour);
    border-radius: var(--border-centre-radius);
  }
}
</style>
