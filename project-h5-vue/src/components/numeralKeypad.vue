<template>
  <div class="numeral-keypad" :style="{ '--titleWidth': props.titleWidth + 'px' }">
    <div class="expand-keypad-box" v-if="props.customizeKeypadData.length">
      <div
        class="keypad"
        :style="{ 'grid-column': customizeKeypadItem.column, 'grid-row': customizeKeypadItem.row }"
        v-for="customizeKeypadItem in props.customizeKeypadData"
        :key="customizeKeypadItem.keyValue"
        @click="customizeKeypad(customizeKeypadItem)"
      >
        {{ customizeKeypadItem.keyName }}
      </div>
    </div>
    <div class="default-keypad-box">
      <div
        class="keypad"
        :class="{ confirm: defaultKeypad.keyValue == '确定' }"
        :style="{ 'grid-column': defaultKeypad.column, 'grid-row': defaultKeypad.row }"
        v-for="defaultKeypad in defaultKeypadData"
        :key="defaultKeypad.keyValue"
        @click="inputKeypad(defaultKeypad)"
      >
        {{ defaultKeypad.keyName }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { mouseDown, mouseUp, mouseMove } from '@/public/index.js'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  customizeKeypadData: {
    type: [Array],
    default: () => [],
  },
  confirmText: {
    type: String,
    default: '确定',
  },
  isStartEnterKeypad: {
    type: Boolean,
    default: false,
  },
})

const defaultKeypadData = reactive([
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
    keyName: props.confirmText,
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

const emit = defineEmits(['update:modelValue', 'complete', 'execute'])

const customizeKeypad = (data) => {
  emit('execute', data.execute)
}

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
      if (modelValue.length === 1 && modelValue === '0') return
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
const enterKeypad = (event) => {
  if (event.key === 'Enter') {
    event.preventDefault()
    emit('complete', Number.parseFloat(props.modelValue))
  }
}

onMounted(() => {
  if (props.isStartEnterKeypad) {
    window.addEventListener('keydown', enterKeypad)
  }
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', enterKeypad)
})
</script>

<style lang="scss" scoped>
.numeral-keypad {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  .default-keypad-box,
  .expand-keypad-box {
    display: grid;
    grid-template-columns:
      calc(25% - 5px + (5px / 3)) calc(25% - 5px + (5px / 3)) calc(25% - 5px + (5px / 3))
      calc(25% - 5px + (5px / 3));
    grid-row-gap: 5px;
    grid-column-gap: 5px;
  }
  .expand-keypad-box {
    margin-bottom: 5px;
  }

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
