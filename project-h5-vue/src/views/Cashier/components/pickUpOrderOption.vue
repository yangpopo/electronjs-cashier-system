<template>
  <containerPopup
    ref="pickUpOrderOptionPopup"
    containerWidth="900"
    containerHeight="600"
    @popupClose="initOptionSelected"
    @keydown.stop
  >
    <template #title>
      <div class="pickup-order-title">
        <div class="title">取单</div>
        <span class="tag">x2</span>
      </div>
    </template>
    <template #extend
      ><img
        @click="printOperate"
        class="pickup-order-print-but"
        src="@/assets/image/public/printer-icon.png"
        alt=""
    /></template>
    <template #container>
      <div class="pickup-order-option">
        <div class="pickup-order-list">
          <div
            class="pickup-order-item"
            :class="{ selected: currentPickupOrderIndex == index }"
            v-for="(item, index) in 10"
            :key="item"
            @click="pickupOrderSelected(index)"
          >
            <div class="index-tag">{{ item }}</div>
            <div class="code-box">
              <div class="code">564654</div>
              <div class="quantity">55</div>
            </div>
            <ul class="container">
              <li><span class="title">挂单时间</span><span class="value">2025-05-26</span></li>
              <li><span class="title">会员卡号</span><span class="value">HYKH1234525124</span></li>
              <li><span class="title">营业员</span><span class="value">刘小二</span></li>
              <li><span class="title">备注</span><span class="value">无备注信息</span></li>
            </ul>
          </div>
        </div>
        <el-table class="pickup-order-details" :data="tableData" border>
          <el-table-column type="index" width="80" label="序号" align="center" />
          <el-table-column prop="date" label="商品名称" align="center" width="180" />
          <el-table-column prop="name" label="数量" align="center" width="180" />
          <el-table-column prop="name" label="单位" align="center" width="180" />
          <el-table-column prop="name" label="售价" align="center" width="180" />
          <el-table-column prop="address" label="小计" align="center" width="180" />
        </el-table>
      </div>
      <div class="operate-box">
        <div class="but cancel" @click="pickUpOrderCancel">取消(Esc)</div>
        <div class="but delete" @click="pickUpOrderDelete">删除(Del)</div>
        <div class="but confirm" @click="pickUpOrderConfirm">取单(Ent)</div>
      </div>
    </template>
  </containerPopup>
</template>

<script setup>
import containerPopup from '@/components/containerPopup.vue'
import { ref, reactive, watchEffect } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const cashierStore = useCashierStore()

const pickUpOrderOptionPopup = ref(null)
defineExpose({ pickUpOrderOptionPopup })

const emit = defineEmits(['cancel', 'delete', 'complete'])

const currentPickupOrderIndex = ref(0) // 当前选中的挂单索引
const pickupOrderSelected = (index) => {
  currentPickupOrderIndex.value = index
}

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
]

const eventKeydown = (event) => {
  if (event.key === 'Escape') {
    event.preventDefault()
    console.log('取消')
    pickUpOrderCancel()
  } else if (event.key === 'Delete') {
    event.preventDefault()
    console.log('删除挂单')
    pickUpOrderDelete()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    console.log('取单')
    pickUpOrderConfirm()
  }
}

// 取单
const pickUpOrderCancel = () => {
  pickUpOrderOptionPopup.value.isShow = false
  emit('cancel')
}

// 删除
const pickUpOrderDelete = () => {
  pickUpOrderOptionPopup.value.isShow = false
  emit('delete')
}

// 确认
const pickUpOrderConfirm = () => {
  pickUpOrderOptionPopup.value.isShow = false
  emit('complete')
}
watchEffect(() => {
  if (pickUpOrderOptionPopup.value?.isShow) {
    cashierStore.settlementButEnt = false
    window.addEventListener('keydown', eventKeydown)
  } else {
    cashierStore.settlementButEnt = true
    window.removeEventListener('keydown', eventKeydown)
  }
})
</script>

<style lang="scss" scoped>
.pickup-order-title {
  font-size: 16px;
  display: flex;
  align-items: flex-end;
  color: var(--font-increase-color);
  .tag {
    font-size: 12px;
    font-weight: normal;
    color: var(--font-activation-color);
    margin-left: 5px;
  }
}
.pickup-order-print-but {
  width: 20px;
  height: 20px;
  cursor: pointer;
  user-select: none;
}
.pickup-order-option {
  width: 100%;
  height: calc(100% - 60px);
  box-sizing: border-box;
  display: flex;
  justify-content: flex-start;
  align-items: stretch;
  margin-bottom: 10px;
  .pickup-order-list {
    width: 280px;
    margin-right: 10px;
    flex-shrink: 0;
    height: calc(100%);
    overflow-y: auto;
    .pickup-order-item {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid var(--border-default-color);
      padding: 0 10px 10px 10px;
      position: relative;
      border-radius: var(--border-centre-radius);
      margin-bottom: 10px;
      &.selected {
        background-color: var(--default-background-light-colour);
        border: 1px solid var(--border-activation-color);
      }
      .index-tag {
        width: 40px;
        height: 25px;
        position: absolute;
        top: 0;
        left: 0;
        border-radius: var(--border-centre-radius) 0 0 0;
        background-color: var(--default-background-color);
        color: var(--font-reverse-color);
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 14px;
      }
      .code-box {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        box-sizing: border-box;
        padding: 5px 0 5px 35px;
        .code {
          font-size: 14px;
        }
        .quantity {
          font-size: 14px;
          font-family: 'MiSans-Bold';
          font-weight: bold;
          color: var(--warn-color);
        }
      }
      .container {
        width: 100%;
        li {
          box-sizing: border-box;
          padding: 3px 0;
          font-size: 12px;
          display: flex;
          .title {
            width: 50px;
            color: var(--font-increase-color);
            margin-right: 10px;
            flex-shrink: 0;
          }
          .value {
            color: var(--font-light-colour);
            word-break: break-all;
          }
        }
      }
    }
  }
  .pickup-order-details {
    width: calc(100% - 310px);
    height: calc(100%);
    overflow-y: auto;
    border: 1px solid var(--border-activation-color);
    border-radius: var(--border-big-radius);
  }
  :deep(.el-table--border th.el-table__cell) {
    color: var(--font-increase-color);
  }
}
.operate-box {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  box-sizing: border-box;
  padding: 10px 0 0 0;
  .but {
    font-size: 14px;
    box-sizing: border-box;
    border-radius: var(--border-centre-radius);
    padding: 8px 15px;
    margin-left: 15px;
    user-select: none;
    cursor: pointer;
    &.cancel {
      color: var(--font-increase-color);
      border: 1px solid var(--border-default-color);
    }
    &.delete {
      color: var(--font-reverse-color);
      background-color: var(--warn-color);
    }
    &.confirm {
      color: var(--font-reverse-color);
      background-color: var(--default-background-color);
    }
  }
}
</style>
