<template>
  <div class="shift-handover">
    <div class="query-option-box">
      <ul class="query-type">
        <li :class="{ selected: queryType === 'now' }" @click="switchQueryType('now')">本次交班</li>
        <li :class="{ selected: queryType === 'history' }" @click="switchQueryType('history')">
          历史交班
        </li>
      </ul>
      <div class="query-condition" v-if="queryType === 'history'">
        <div class="salesclerk option">
          <div class="title">营业员:</div>
          <el-select
            class="select-box"
            v-model="value"
            :options="options"
            clearable
            placeholder="选择营业员"
          />
        </div>
        <div class="time option">
          <div class="title">时间查询:</div>
          <el-config-provider :locale="zhCn">
            <el-date-picker
              class="date-picker"
              v-model="value"
              type="datetimerange"
              range-separator="~"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              :disabled-date="disabledDate"
              format="YYYY-MM-DD HH:mm"
              value-format="YYYY-MM-DD HH:mm"
            />
          </el-config-provider>
        </div>
      </div>
    </div>
    <NowScheduling v-if="queryType == 'now'" />
    <HistoryScheduling v-else-if="queryType == 'history'" />
  </div>
</template>

<script setup>
import NowScheduling from './components/NowScheduling.vue'
import HistoryScheduling from './components/HistoryScheduling.vue'
import { ref, reactive } from 'vue'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { useCashierStore } from '@/stores/cashier'

const sumStore = useCashierStore()

const queryType = ref('now')

const switchQueryType = (data) => {
  queryType.value = data
}

const value = ref('')

const options = reactive([
  {
    value: 'Option1',
    label: 'Option1',
  },
  {
    value: 'Option2',
    label: 'Option2',
  },
  {
    value: 'Option3',
    label: 'Option3',
  },
  {
    value: 'Option4',
    label: 'Option4',
  },
  {
    value: 'Option5',
    label: 'Option5',
  },
])

const disabledDate = (time) => {
  return time.getTime() > Date.now()
}
</script>

<style lang="scss" scoped>
.shift-handover {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border-radius: var(--border-big-radius);
  background-color: var(--page-main-color);
  padding: 0;
  .query-option-box {
    width: 100%;
    box-sizing: border-box;
    padding: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    .query-type {
      display: flex;
      align-items: center;
      box-sizing: border-box;
      padding: 3px 5px;
      background-color: var(--default-background-grey-colour);
      border-radius: 50px;
      width: 350px;
      li {
        width: 50%;
        box-sizing: border-box;
        padding: 8px;
        text-align: center;
        font-size: 14px;
        color: var(--font-default-color);
        cursor: pointer;
        user-select: none;
        &.selected {
          color: var(--font-activation-color);
          background-color: var(--menu-default-color);
          border-radius: 50px;
          font-family: 'MiSans-Bold';
          font-weight: bold;
        }
      }
    }
    .query-condition {
      display: flex;
      text-align: center;
      .option {
        display: flex;
        align-items: center;
        margin-left: 15px;
        > .title {
          font-size: 14px;
          color: var(--font-default-color);
          margin-right: 10px;
        }
      }
      .salesclerk {
        .select-box {
          width: 120px;
        }
      }
      .time {
        :deep(.date-picker) {
          width: 330px;
        }
      }
    }
  }
}
</style>
