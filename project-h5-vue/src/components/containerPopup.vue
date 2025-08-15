<template>
  <Teleport to="body">
    <div class="container-popup" v-if="isShow">
      <div
        class="popup-box"
        :style="{
          '--containerWidth': props.containerWidth + 'px',
          '--containerHeight': props.containerHeight + 'px',
        }"
      >
        <div class="title-box">
          <div class="left">
            <slot name="title"></slot>
          </div>
          <div class="right">
            <div class="extend">
              <slot name="extend"></slot>
            </div>
            <el-icon class="close-but" size="20" color="rgba(153, 153, 153, 1)" @click="popupClose"
              ><Close
            /></el-icon>
          </div>
        </div>
        <div class="slot-container">
          <slot name="container"></slot>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, defineExpose, nextTick, watch } from 'vue'

const props = defineProps({
  containerWidth: {
    type: [Number, String],
    default: 350,
    required: false,
  },
  containerHeight: {
    type: [Number, String],
    default: 350,
    required: false,
  },
})

const editShoppingCartPopup = ref(null) // 弹出层容器

const emit = defineEmits(['popupClose'])

const isShow = ref(false) // 是否显示弹出层

const popupClose = () => {
  emit('popupClose')
  isShow.value = false
}

defineExpose({ isShow })
</script>

<style lang="scss" scoped>
.container-popup {
  width: 100vw;
  height: 100vh;
  position: fixed;
  background-color: var(--popup-background-color);
  top: 0;
  left: 0;
  z-index: 9;
  .popup-box {
    width: var(--containerWidth);
    height: var(--containerHeight);
    background-color: var(--page-main-color);
    border-radius: var(--border-big-radius);
    box-sizing: border-box;
    padding: 0 15px 15px 15px;
    position: absolute;
    top: 45%;
    left: 50%;
    transform: translate(-50%, -50%);
    .title-box {
      width: 100%;
      box-sizing: border-box;
      padding: 15px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .left {
        font-size: 14px;
        font-weight: bold;
        width: 80%;
        white-space: nowrap; /* 不换行 */
        overflow: hidden; /* 隐藏超出的内容 */
        text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
      }
      .right {
        display: flex;
        align-items: center;
        flex-shrink: 0;
        margin-left: 10px;
        .extend {
          display: flex;
          align-items: center;
        }
        .close-but {
          position: relative;
          cursor: pointer;
          margin-left: 20px;
        }
      }
    }
    .slot-container {
      width: 100%;
      height: calc(100% - 50px);
      overflow-x: auto;
    }
  }
}
</style>
