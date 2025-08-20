<template>
  <div class="now-scheduling">
    <div class="employee-info">
      <div class="employee">
        <div class="avatar">
          <img class="avatar-img" src="" alt="" />
        </div>
        <div class="name">刘小二</div>
        <div class="phone">17712563253</div>
        <div class="honor">
          <img class="icon" src="@/assets/image/ShiftHandover/honor-icon-01.png" alt="" />
          <img class="icon" src="@/assets/image/ShiftHandover/honor-icon-02.png" alt="" />
          <img class="icon" src="@/assets/image/ShiftHandover/honor-icon-03.png" alt="" />
        </div>
      </div>
      <div class="employee-company-info">
        <div class="head">
          <dl class="time">
            <dt>入职天数(天)</dt>
            <dd>5</dd>
          </dl>
          <div class="edit-but">编辑资料</div>
        </div>
        <div class="footer">
          <div class="item">
            <img class="item-icon" src="@/assets/image/ShiftHandover/icon-01.png" alt="" />
            <dl>
              <dt>总收银金额(元)</dt>
              <dd>15,934.59</dd>
            </dl>
          </div>
          <div class="item">
            <img class="item-icon" src="@/assets/image/ShiftHandover/icon-02.png" alt="" />
            <dl>
              <dt>总接待客户数(人)</dt>
              <dd>152</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
    <div class="work-details">
      <div class="title">本次交班单详情</div>
      <div class="details-box">
        <dl class="details-item">
          <dt>交班单号：</dt>
          <dd>25124552235</dd>
        </dl>
        <dl class="details-item">
          <dt>当班时间：</dt>
          <dd>2025-06-15 15:24:30</dd>
        </dl>
        <dl class="details-item">
          <dt>交班时间：</dt>
          <dd>2025-06-15 23:35:12</dd>
        </dl>
        <dl class="details-item">
          <dt>交易笔数：</dt>
          <dd>89</dd>
        </dl>
        <dl class="details-item">
          <dt>收款合计：</dt>
          <dd>4215.26</dd>
        </dl>
        <dl class="details-item">
          <dt>实收合计：</dt>
          <dd>4215.26</dd>
        </dl>
        <dl class="details-item">
          <dt>折扣金额：</dt>
          <dd>0.00</dd>
        </dl>
        <dl class="details-item">
          <dt>退款笔数：</dt>
          <dd>0</dd>
        </dl>
        <dl class="details-item">
          <dt>退款金额：</dt>
          <dd>0.00</dd>
        </dl>
        <dl class="details-item">
          <dt>当班金额：</dt>
          <dd>500.00</dd>
        </dl>
        <dl class="details-item">
          <dt>应交金额：</dt>
          <dd>4715.26</dd>
        </dl>
      </div>
    </div>

    <div class="connect-but">交班(Ent)</div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useCashierStore } from '@/stores/cashier'

const sumStore = useCashierStore()
</script>

<style lang="scss" scoped>
.now-scheduling {
  width: 100%;
  height: calc(100% - 75px);
  box-sizing: border-box;
  padding: 10px 80px 0 80px;
  .employee-info {
    width: 100%;
    display: flex;
    margin-bottom: 20px;
    .employee {
      width: 100px;
      margin-right: 20px;
      .avatar {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background-color: var(--default-background-light-colour);
        position: relative;
        margin: 0 auto 10px;
        margin-right: 10px;
        flex-shrink: 0;
        .avatar-img {
          background-color: aqua;
          width: 60%;
          height: 60%;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
      }
      .name {
        width: 100%;
        font-size: 14px;
        color: var(--font-increase-color);
        margin-bottom: 5px;
        text-align: center;
      }
      .phone {
        width: 100%;
        font-size: 14px;
        color: var(--font-light-colour);
        margin-bottom: 5px;
        text-align: center;
      }
      .honor {
        width: 100%;
        display: flex;
        justify-content: space-between;
        .icon {
          width: 15px;
          height: 15px;
        }
      }
    }
    .employee-company-info {
      width: calc(100% - 100px - 20px);
      box-sizing: border-box;
      background-color: var(--default-background-baby-blue);
      border-radius: var(--border-big-radius);
      padding: 20px 50px;
      .head {
        display: flex;
        justify-content: space-between;
        box-sizing: border-box;
        padding-bottom: 10px;
        border-bottom: 1px solid var(--border-default-color);
        margin-bottom: 15px;
        .time {
          dt {
            font-size: 12px;
            color: var(--font-increase-color);
          }
          dd {
            font-size: 24px;
            font-family: 'MiSans-Bold';
            font-weight: bold;
            color: var(--font-activation-color);
            margin-top: 5px;
          }
        }
        .edit-but {
          width: 120px;
          height: 35px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 14px;
          box-sizing: border-box;
          padding: 5px;
          border: 1px solid var(--border-default-color);
          color: var(--font-pole-light-colour);
          border-radius: var(--border-radius);
          cursor: pointer;
          user-select: none;
          &:active {
            background-color: var(--default-background-light-colour);
          }
        }
      }
      .footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        .item {
          display: flex;
          align-items: center;
          .item-icon {
            width: 50px;
            height: 50px;
            margin-right: 10px;
          }
          dl {
            dt {
              font-size: 12px;
              color: var(--font-secondary-color);
            }
            dd {
              font-size: 18px;
              font-family: 'MiSans-Bold';
              font-weight: bold;
              color: var(--font-increase-color);
              margin-top: 5px;
            }
          }
        }
      }
    }
  }
  .work-details {
    box-sizing: border-box;
    background-color: var(--default-background-baby-blue);
    border-radius: var(--border-big-radius);
    padding: 20px 30px;
    margin-bottom: 20px;
    .title {
      width: 100%;
      text-align: center;
      font-size: 20px;
      font-family: 'MiSans-Bold';
      font-weight: bold;
      color: var(--font-increase-color);
      margin-bottom: 20px;
    }
    .details-box {
      width: 100%;
      display: flex;
      flex-wrap: wrap;
      .details-item {
        width: 33.333%;
        display: flex;
        font-size: 14px;
        box-sizing: border-box;
        padding: 5px 0;
        dt {
          font-family: 'MiSans-Bold';
          font-weight: bold;
          color: var(--font-increase-color);
        }
        dd {
          color: var(--font-secondary-color);
        }
      }
    }
  }
  .connect-but {
    width: 120px;
    height: 45px;
    font-size: 14px;
    color: var(--font-reverse-color);
    background-color: var(--default-background-color);
    border-radius: var(--border-radius);
    margin: 0 auto;
    box-sizing: border-box;
    padding: 5px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    user-select: none;
  }
}
</style>
