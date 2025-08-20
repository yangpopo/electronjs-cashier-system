<template>
  <div class="history-scheduling">
    <el-table :data="tableData" class="history-table">
      <el-table-column align="center" type="index" label="序号" width="80" />
      <el-table-column align="center" prop="date" label="交班单号" width="180" />
      <el-table-column align="center" prop="name" label="收银员" width="180" />
      <el-table-column align="center" prop="date" label="当班时间" width="180" />
      <el-table-column align="center" prop="name" label="交班时间" width="180" />
      <el-table-column align="center" prop="date" label="交易笔数" width="180" />
      <el-table-column align="center" prop="name" label="当班金额" width="180" />
      <el-table-column align="center" prop="date" label="收款合计" width="180" />
      <el-table-column align="center" prop="name" label="应交合计" width="180" />
      <el-table-column align="center" prop="date" label="实收合计" width="180" />
      <el-table-column align="center" prop="name" label="折扣金额" width="180" />
      <el-table-column align="center" prop="date" label="退款笔数" width="180">
        <template #default="scope">
          <el-button link type="danger" size="small">{{ scope.row.date }}</el-button>
        </template>
      </el-table-column>
      <el-table-column prop="name" label="退款金额" width="180" />
      <el-table-column fixed="right" prop="name" label="操作" width="80">
        <template #default>
          <el-button link type="primary" size="small">补打小票</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useCashierStore } from '@/stores/cashier'

const sumStore = useCashierStore()

const tableData = reactive([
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
])
</script>

<style lang="scss" scoped>
.history-scheduling {
  width: 100%;
  height: calc(100% - 75px);
  box-sizing: border-box;
  .history-table {
  }
  :deep(.el-table th.el-table__cell) {
    background-color: var(--default-background-baby-blue);
  }
  :deep(.el-table th.el-table__cell.is-leaf) {
    border-bottom: var(--border-default-color);
    color: var(--font-increase-color);
  }
}
</style>
