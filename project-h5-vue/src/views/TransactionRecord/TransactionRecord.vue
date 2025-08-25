<template>
  <div class="transaction-record">
    <div class="query-option-box">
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
      <div class="member option">
        <div class="title">会员查询:</div>
        <el-select
          class="select-box"
          v-model="value"
          :options="options"
          clearable
          placeholder="选择会员"
        />
      </div>
      <div class="more option">
        <el-input v-model="value" placeholder="请输入会员卡号查询" class="input-select">
          <template #prepend>
            <el-select v-model="value" placeholder="Select" style="width: 100px">
              <el-option label="会员卡号" value="1" />
              <el-option label="订单单号" value="2" />
            </el-select>
          </template>
        </el-input>
      </div>
      <div class="start-query">查询(Ent)</div>
    </div>
    <div class="main">
      <div class="order-box">
        <div class="count-box">
          <div class="count-item">
            <div class="title">
              <i class="icon"></i>
              订单数量
            </div>
            <div class="val"><span>10</span>单</div>
          </div>
          <div class="count-item">
            <div class="title">
              <i class="icon"></i>
              会员订单数
            </div>
            <div class="val"><span>10</span>单</div>
          </div>
          <div class="count-item">
            <div class="title">
              <i class="icon"></i>
              总收益
            </div>
            <div class="val"><span>10</span>元</div>
          </div>
          <div class="count-item">
            <div class="title">
              <i class="icon"></i>
              优惠金额
            </div>
            <div class="val"><span>10</span>元</div>
          </div>
        </div>
        <div class="order-list">
          <div
            class="order-item"
            :class="{ selected: value == currentSelectedOrders }"
            v-for="value in 10"
            :key="value"
            @click="switchOrders(value)"
          >
            <div class="order-number">
              <div class="number">BHJ56325145425</div>
              <div class="label">
                <span class="payment-label">现金支付</span>
                <span class="type">零售</span>
              </div>
            </div>
            <div class="order-info-box">
              <ul class="order-info">
                <li><span class="title">收营员:</span><span class="val">刘小二</span></li>
                <li><span class="title">会员:</span><span class="val">杨先生</span></li>
                <li>
                  <span class="title">时间:</span><span class="val">2025-06-15 15:24:35</span>
                </li>
                <li><span class="title">备注:</span><span class="val">暂无备注信息</span></li>
              </ul>
              <dl class="amount">
                <dt>￥206.95</dt>
                <dd>￥206.95</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
      <div class="order-details">
        <div class="list-title">
          <div class="name">序号/商品名称</div>
          <div class="number">单价*数量/单位</div>
          <div class="subtotal">小计</div>
        </div>
        <div class="list-box">
          <shoppingCartGoods
            :index="index"
            v-for="(item, index) in 10"
            :key="item.id"
          ></shoppingCartGoods>
        </div>
        <dl class="total-box">
          <dt><span>合计数量：5</span><span>合计金额：50.83</span></dt>
          <dd class="total"><span>总计金额</span><span>￥50.83</span></dd>
          <dd class="amount-paid"><span>实付金额</span><span>￥50.83</span></dd>
        </dl>
      </div>
    </div>
  </div>
</template>

<script setup>
import shoppingCartGoods from '@/components/shoppingCartGoods.vue'
import { ref, reactive } from 'vue'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { useCashierStore } from '@/stores/cashier'

const sumStore = useCashierStore()

const value = ref('')

const options = [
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
]

const disabledDate = (time) => {
  return time.getTime() > Date.now()
}

const currentSelectedOrders = ref(0)
const switchOrders = (data) => {
  currentSelectedOrders.value = data
}
</script>

<style lang="scss" scoped>
.transaction-record {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border-radius: var(--border-big-radius);
  background-color: var(--page-main-color);
  padding: 0 10px 10px 10px;
  .query-option-box {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    padding: 15px 10px;
    border-bottom: 1px solid var(--border-default-color);
    .option {
      display: flex;
      align-items: center;
      margin-right: 15px;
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
    .member {
      .select-box {
        width: 120px;
      }
    }
    .more {
      .input-select {
        width: 320px;
        background-color: var(--default-background-grey-colour);
        border-radius: var(--border-small-radius);
        :deep(.el-input__wrapper),
        :deep(.el-input-group__prepend) {
          background-color: transparent;
        }
        :deep(.el-select__wrapper),
        :deep(.el-input-group__prepend),
        :deep(.el-input__wrapper) {
          box-shadow: none;
        }
      }
    }
    .start-query {
      font-size: 14px;
      color: var(--font-reverse-color);
      background-color: var(--default-background-color);
      box-sizing: border-box;
      padding: 6px 10px;
      border-radius: var(--border-small-radius);
      cursor: pointer;
      user-select: none;
    }
  }
  .main {
    width: 100%;
    height: calc(100% - 70px);
    box-sizing: border-box;
    padding-top: 10px;
    display: flex;
    justify-content: flex-start;
    align-items: stretch;
    .order-box {
      width: calc(100% - 400px);
      .count-box {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: stretch;
        margin-bottom: 10px;
        .count-item {
          width: calc(25% - 10px);
          border-radius: var(--border-centre-radius);
          box-sizing: border-box;
          padding: 10px 15px 15px 15px;
          color: var(--font-reverse-color);
          .title {
            display: flex;
            align-items: center;
            font-size: 12px;
            margin-bottom: 10px;
            .icon {
              width: 10px;
              height: 10px;
              border-radius: 50%;
              margin-right: 10px;
              background-color: rgba(255, 213, 4, 1);
            }
          }
          .val {
            font-size: 12px;
            span {
              font-size: 20px;
              font-family: 'MiSans-Bold';
              font-weight: bold;
              margin-right: 5px;
            }
          }
          &:nth-child(1) {
            background: linear-gradient(
              135deg,
              rgba(135, 133, 224, 1) 0%,
              rgba(146, 160, 253, 1) 100%
            );
          }
          &:nth-child(2) {
            background: linear-gradient(
              135deg,
              rgba(190, 140, 239, 1) 0%,
              rgba(200, 159, 243, 1) 100%
            );
          }
          &:nth-child(3) {
            background: linear-gradient(
              225deg,
              rgba(255, 180, 168, 1) 0%,
              rgba(239, 158, 134, 1) 100%
            );
          }
          &:nth-child(4) {
            background: linear-gradient(
              225deg,
              rgba(152, 204, 255, 1) 0%,
              rgba(124, 185, 241, 1) 100%
            );
          }
        }
      }
      .order-list {
        width: 100%;
        height: calc(100% - 90px);
        overflow-y: auto;
        .order-item {
          width: 100%;
          box-sizing: border-box;
          padding: 10px;
          border-bottom: 1px solid var(--border-default-color);
          &.selected {
            background-color: var(--default-background-light-colour);
          }
          .order-number {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
            .number {
              font-size: 16px;
              font-family: 'MiSans-Bold';
              font-weight: bold;
            }
            .label {
              display: flex;
              align-items: center;
              .payment-label {
                font-size: 12px;
                box-sizing: border-box;
                color: rgba(255, 141, 26, 1);
                background-color: rgba(255, 246, 237, 1);
                border-radius: var(--border-small-radius);
                padding: 3px 5px;
                zoom: 0.65;
              }
              .type {
                font-size: 12px;
                box-sizing: border-box;
                color: rgba(42, 130, 228, 1);
                background-color: rgba(222, 237, 255, 1);
                border-radius: var(--border-small-radius);
                padding: 3px 5px;
                margin-left: 5px;
                zoom: 0.65;
              }
            }
          }
          .order-info-box {
            display: flex;
            align-items: flex-start;
            .order-info {
              width: calc(100% - 150px);
              li {
                display: flex;
                align-items: center;
                font-size: 12px;
                box-sizing: border-box;
                padding: 5px 0;
                .title {
                  color: var(--font-increase-color);
                }
                .val {
                  color: var(--font-light-colour);
                  margin-left: 5px;
                  max-width: 70%; /* 设置最大宽度以限制文本的显示长度 */
                  white-space: nowrap; /* 不换行 */
                  overflow: hidden; /* 隐藏超出的内容 */
                  text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
                }
              }
            }
            .amount {
              width: 150px;
              dt {
                text-align: right;
                font-size: 21px;
                font-family: 'MiSans-Bold';
                font-weight: bold;
                color: var(--font-increase-color);
                margin-bottom: 5px;
              }
              dd {
                text-align: right;
                font-size: 14px;
                color: var(--warn-color);
              }
            }
          }
        }
      }
    }
    .order-details {
      width: calc(400px - 15px);
      box-sizing: border-box;
      padding: 0 5px 0 15px;
      margin-left: 15px;
      border-left: 1px solid var(--border-default-color);
      .list-title {
        width: 100%;
        font-size: 12px;
        font-family: 'MiSans-Bold';
        font-weight: bold;
        display: flex;
        box-sizing: border-box;
        padding: 12px 25px 12px 15px;
        white-space: nowrap;
        user-select: none;
        .name {
          width: 55%;
          box-sizing: border-box;
        }
        .number {
          width: calc(45% - 70px);
          box-sizing: border-box;
          text-align: right;
        }
        .subtotal {
          width: 70px;
          box-sizing: border-box;
          text-align: right;
        }
      }
      .list-box {
        width: 100%;
        height: calc(100% - 170px);
        overflow-y: auto;
        margin-bottom: 10px;
      }
      .total-box {
        width: 100%;
        box-sizing: border-box;
        dt {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 18px;
          color: var(--font-secondary-color);
          box-sizing: border-box;
          padding: 10px 0;
          border-bottom: 1px solid var(--border-default-color);
          margin-bottom: 10px;
        }
        dd {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 16px;
          box-sizing: border-box;
          padding: 5px 0;
          &.total {
            color: var(--font-pole-light-colour);
          }
          &.amount-paid {
            color: var(--font-increase-color);
          }
        }
      }
    }
  }
}
</style>
