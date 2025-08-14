<template>
  <div class="numeral-keypad" :style="{ '--titleWidth': props.titleWidth + 'px' }">
    <div
      class="keypad"
      :class="{ confirm: keypad.keyValue == '确定' }"
      :style="{ 'grid-column': keypad.column, 'grid-row': keypad.row }"
      v-for="keypad in keypadData"
      :key="keypad.keyValue"
      @click="inputKeypad(keypad)"
    >
      {{ keypad.keyName }}
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { mouseDown, mouseUp, mouseMove } from '@/public/index.js'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
})

const keypadData = reactive([
  {
    keyValue: 7,
    keyName: '7',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: 8,
    keyName: '8',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: 9,
    keyName: '9',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: '退格',
    keyName: '退格',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: 4,
    keyName: '4',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: 5,
    keyName: '5',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: 6,
    keyName: '6',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: '清除',
    keyName: '清除',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: 1,
    keyName: '1',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: 2,
    keyName: '2',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: 3,
    keyName: '3',
    column: 'auto',
    row: 'auto',
  },
  {
    keyValue: '确定',
    keyName: '确定',
    column: '4',
    row: '3/5',
  },
  {
    keyValue: 0,
    keyName: '0',
    column: '1/3',
    row: 'auto',
  },
  {
    keyValue: '.',
    keyName: '.',
    column: 'auto',
    row: 'auto',
  },
])

const emit = defineEmits(['update:modelValue', 'complete'])
const inputKeypad = (data) => {
  if (data.keyValue === '退格') {
    emit('update:modelValue', props.modelValue.toString().slice(0, -1) || '0')
  } else if (data.keyValue === '清除') {
    emit('update:modelValue', '0')
  } else if (data.keyValue === '确定') {
    emit('complete', Number.parseFloat(props.modelValue))
  } else {
    let modelValue = props.modelValue
    if (data.keyValue === 0) {
      if (modelValue.length == 1 && modelValue === '0') return
    }
    if (data.keyValue === '.') {
      if (modelValue.includes('.')) return
      if (modelValue == 0) {
        modelValue = '0.'
        emit('update:modelValue', modelValue)
        return
      }
    }
    if (modelValue == '0') {
      modelValue = data.keyValue.toString()
    } else {
      modelValue += data.keyValue.toString()
    }

    emit('update:modelValue', modelValue)
  }
}
</script>

<style lang="scss" scoped>
.numeral-keypad {
  width: 100%;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto auto auto auto;
  grid-row-gap: 5px;
  grid-column-gap: 5px;
  padding: 10px;

  .keypad {
    padding: 7px 10px;
    box-sizing: border-box;
    font-size: 14px;
    color: var(--font-increase-color);
    border: 1px solid var(--border-default-color);
    border-radius: var(--border-centre-radius);
    display: flex;
    justify-content: center;
    align-items: center;
    user-select: none;
    cursor: pointer;
    background-color: #fff;
    &.confirm {
      background-color: var(--default-background-color);
      color: var(--font-activation-reverse-color);
      &:active {
        background-color: var(--default-background-color);
      }
    }
    &:active {
      background-color: var(--focus-colour);
    }
  }
}
</style>
