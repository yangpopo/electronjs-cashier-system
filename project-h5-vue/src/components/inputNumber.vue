<template>
  <div class="input-number">
    <span class="sub" @click="numberModify('sub')">
      <img src="@/assets/image/cashier/input-number-sub-icon.png" alt="" />
    </span>
    <input
      class="input-obj"
      :class="{ readonly: props.readonly, disabled: props.disabled }"
      type="text"
      :value="props.modelValue"
      @input="handleInput"
      @blur="blurInput"
      :readonly="props.readonly"
      :disabled="props.disabled"
      @keyup.enter="completeInput"
    />
    <span class="add" @click="numberModify('add')"
      ><img src="@/assets/image/cashier/input-number-add-icon.png" alt=""
    /></span>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { mouseDown, mouseUp, mouseMove } from '@/public/index.js'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  titleWidth: {
    type: Number,
    default: 100,
  },
  modelValue: {
    type: [String, Number],
    default: '',
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  focus: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue', 'complete'])
let setTimeoutObj = null
const handleInput = (e) => {
  clearTimeout(setTimeoutObj)
  setTimeoutObj = setTimeout(() => {
    emit('update:modelValue', e.target.value)
  }, 500)
}
const blurInput = (e) => {
  emit('update:modelValue', Number.parseFloat(e.target.value) || 0)
}
const completeInput = (e) => {
  emit('complete')
}

const numberModify = (type) => {
  let modelValue = 0
  if (type === 'add') {
    modelValue = Number.parseFloat(props.modelValue) + 1
  } else if (type === 'sub') {
    modelValue = Number.parseFloat(props.modelValue) - 1
    if (modelValue <= 0) {
      modelValue = 0
    }
  }
  emit('update:modelValue', modelValue)
}
</script>

<style lang="scss" scoped>
.input-number {
  width: 100%;
  height: 24px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  .sub,
  .add {
    width: 24px;
    height: 24px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    user-select: none;
    background-color: var(--default-background-light-colour);
    flex-shrink: 0;
    img {
      width: 14px;
      height: 14px;
    }
  }
  .sub {
    border-radius: var(--border-centre-radius) 0 0 var(--border-centre-radius);
  }
  .add {
    border-radius: 0 var(--border-centre-radius) var(--border-centre-radius) 0;
  }
  .input-obj {
    width: 100%;
    flex: 1;
    height: 24px;
    border: none;
    outline: none;
    text-align: center;
    font-size: 12px;
    box-sizing: border-box;
    padding: 0 5px;
  }
}
</style>
