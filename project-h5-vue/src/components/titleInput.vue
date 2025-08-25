<template>
  <div class="title-input" :style="{ '--titleWidth': props.titleWidth + 'px' }">
    <span class="title" v-if="props.title">{{ props.title }}</span>
    <input
      ref="inputObj"
      class="input-obj"
      :class="{ readonly: props.readonly, disabled: props.disabled }"
      type="text"
      :placeholder="props.placeholder"
      :value="props.modelValue"
      @input="handleInput"
      :readonly="props.readonly"
      :disabled="props.disabled"
      @keyup.enter="completeInput"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, watch } from 'vue'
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
  placeholder: {
    type: String,
    default: '请输入',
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
const handleInput = (e) => {
  emit('update:modelValue', e.target.value)
}
const completeInput = (e) => {
  emit('complete')
}

// 聚焦input元素
const inputObj = ref(null)
watch(
  () => props.focus,
  (newVal) => {
    if (newVal) {
      inputObj.value.focus()
    }
  },
)
onMounted(() => {
  if (props.focus) {
    nextTick(() => {
      inputObj.value.focus()
    })
  }
})
</script>

<style lang="scss" scoped>
.title-input {
  width: 100%;
  height: 30px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  .title {
    box-sizing: border-box;
    background-color: var(--menu-activation-color);
    color: var(--font-activation-reverse-color);
    font-size: 14px;
    padding: 5px;
    width: var(--titleWidth);
    height: 30px;
    display: flex;
    justify-content: center;
    align-items: baseline;
    flex-shrink: 0;
  }
  .input-obj {
    border: 1px solid var(--border-default-color);
    border-left: none;
    box-sizing: border-box;
    width: 100%;
    height: 30px;
    font-size: 14px;
    font-family: 'MiSans-Bold';
    font-weight: bold;
    padding: 0 10px;
    &.readonly,
    &.disabled {
      background-color: var(--default-background-grey-colour);
      color: var(--font-pole-light-colour);
      cursor: not-allowed;
    }
  }
}
</style>
