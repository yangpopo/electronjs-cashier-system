<template>
  <div class="weight-modify-option">
    <titleInput class="title-input" title="数量" :titleWidth="80" v-model="weightValue" />
    <numeralKeypad class="numeral-keypad" v-model="weightValue" @complete="completeInput" />
  </div>
</template>

<script setup>
import titleInput from '@/components/titleInput.vue'
import numeralKeypad from '@/components/numeralKeypad.vue'
import { ref, reactive } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const weightValue = ref(0) // 重量值

const emit = defineEmits(['complete'])
const completeInput = (data) => {
  emit('complete', data)
}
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
