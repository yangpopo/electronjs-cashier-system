<template>
  <editShoppingCartPopup ref="batchOptionPopup" title="批次" @popupClose="initOptionSelected">
    <div class="batch-option">
      <div class="batch-item" v-for="item in 10" :key="item">
        <div class="index-tag">{{ item }}</div>
        <div class="code-box">
          <div class="code">PCH12543568888</div>
          <inputNumber class="input-number" v-model="inputNumberVal" />
        </div>
        <ul class="container">
          <li><span class="title">入库时间</span><span class="value">2025-05-26</span></li>
          <li><span class="title">产地信息</span><span class="value">湖南省-长沙市</span></li>
          <li><span class="title">检测信息</span><span class="value">合格</span></li>
        </ul>
      </div>
    </div>
  </editShoppingCartPopup>
</template>

<script setup>
import editShoppingCartPopup from '@/components/editShoppingCartPopup.vue'
import inputNumber from '@/components/inputNumber.vue'
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

const weightValue = ref('') // 重量值

const batchOptionPopup = ref(null) // 优惠券选项弹窗
defineExpose({ batchOptionPopup })

const emit = defineEmits(['complete'])
const completeInput = (data) => {
  emit('complete', data)
}
const initOptionSelected = () => {
  emit('complete')
}

const inputNumberVal = ref(0)
</script>

<style lang="scss" scoped>
.batch-option {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  .batch-item {
    width: 100%;
    box-sizing: border-box;
    padding: 10px;
    border: 1px solid var(--border-default-color);
    border-radius: var(--border-centre-radius);
    position: relative;
    margin-bottom: 10px;
    .index-tag {
      position: absolute;
      top: 0;
      left: 0;
      background-color: var(--default-background-color);
      color: var(--font-reverse-color);
      width: 40px;
      height: 30px;
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: var(--border-centre-radius) 0 0 0;
      font-size: 12px;
    }
    .code-box {
      width: 100%;
      box-sizing: border-box;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-left: 35px;
      color: var(--font-increase-color);
      margin-bottom: 5px;

      .code {
        width: calc(100% - 100px - 10px);
        font-size: 14px;
        white-space: nowrap; /* 不换行 */
        overflow: hidden; /* 隐藏超出的内容 */
        text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
      }
      .input-number {
        width: 100px;
        margin-left: 10px;
      }
    }
    .container {
      width: 100%;
      li {
        box-sizing: border-box;
        padding: 3px 0;
        font-size: 12px;
        .title {
          color: var(--font-increase-color);
          margin-right: 10px;
        }
        .value {
          color: var(--font-light-colour);
        }
      }
    }
  }
}
</style>
