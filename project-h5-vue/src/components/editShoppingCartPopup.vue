<template>
  <div
    class="edit-shopping-cart-popup"
    ref="editShoppingCartPopup"
    :style="{ '--width': popupSize.width + 'px', '--height': popupSize.height + 'px' }"
    v-show="isShow"
  >
    <div
      v-if="isShow"
      class="popup-box"
      :style="{ '--containerWidth': props.containerWidth + 'px' }"
    >
      <el-icon class="close-but" size="20" color="rgba(153, 153, 153, 1)" @click="isShow = false"
        ><Close
      /></el-icon>
      <div class="title" v-if="props.title">{{ props.title }}</div>
      <div class="slot-container">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, defineExpose, nextTick, watch } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  containerWidth: {
    type: Number,
    default: 350,
    required: false,
  },
})

const editShoppingCartPopup = ref(null) // 弹出层容器
// 弹出层大小
const popupSize = reactive({
  width: 0,
  height: 0,
})

const eventWinResize = () => {
  if (!isShow.value) return
  const winSize = {
    width: window.innerWidth,
    height: window.innerHeight,
  }
  const rect = editShoppingCartPopup.value.getBoundingClientRect()
  popupSize.width = winSize.width - rect.left
  popupSize.height = winSize.height - rect.top - 10
}

const emit = defineEmits(['popupClose'])

const isShow = ref(false) // 是否显示弹出层
// 初始化弹出层大小
watch(
  () => isShow.value,
  (newVal) => {
    if (newVal) {
      nextTick(() => {
        eventWinResize() // 初始化
        window.addEventListener('resize', eventWinResize)
      })
    } else {
      window.removeEventListener('resize', eventWinResize)
      emit('popupClose')
    }
  },
)

defineExpose({ isShow })
</script>

<style lang="scss" scoped>
.edit-shopping-cart-popup {
  width: var(--width);
  height: var(--height);
  position: absolute;
  background-color: var(--popup-background-color);
  top: 0%;
  left: calc(100% - 10px);
  z-index: 1;
  .popup-box {
    width: var(--containerWidth);
    height: 100%;
    background-color: var(--page-main-color);
    border-radius: 0 var(--border-big-radius) var(--border-big-radius) 0;
    box-sizing: border-box;
    padding: 40px 15px 15px 15px;
    position: relative;
    .close-but {
      position: absolute;
      top: 10px;
      right: 10px;
      cursor: pointer;
    }
    .title {
      width: 100%;
      font-size: 14px;
      font-family: 'MiSans-Bold';
      font-weight: bold;
      margin-bottom: 10px;
    }
    .slot-container {
      width: 100%;
      height: calc(100% - 30px);
      overflow-y: auto;
    }
  }
}
</style>
