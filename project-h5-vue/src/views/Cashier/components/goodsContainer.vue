<template>
  <div class="goods-container">
    <div class="goods-class-box" ref="goodsClassBox">
      <ul class="goods-class">
        <li
          class="class-item"
          :class="{ selected: currentClassIndex == index }"
          v-for="(goodsClassItem, index) in goodsClass"
          :key="goodsClassItem.className"
          @click="selectClass(index)"
        >
          {{ goodsClassItem.className }}
        </li>
      </ul>
      <ul class="goods-item-class">
        <li
          class="goods-item"
          :class="{ selected: currentGoodsClassIndex == index }"
          v-for="(goodsItem, index) in goodsClass[currentClassIndex].classList"
          :key="goodsItem.className"
          @click="selectGoodsClass(index)"
        >
          {{ goodsItem.className }}
        </li>
      </ul>
    </div>
    <div class="goods-list" :style="{ height: `calc(100% - ${goodsClassBoxHeight}px)` }">
      <div class="goods-search">
        <el-icon class="search-icon" v-if="!searchKey" size="20" color="rgba(153, 153, 153, 1)"
          ><Search
        /></el-icon>
        <input
          class="input-obj"
          v-model="searchKey"
          type="text"
          placeholder="输入商品名称或者编码查询"
          maxlength="35"
        />
      </div>
      <div class="goods-list-box">
        <div class="goods-add">
          <el-icon class="add-icon" size="25" color="rgba(85, 85, 85, 1)"
            ><CirclePlusFilled
          /></el-icon>
          <span class="title">新增临时商品</span>
        </div>
        <div
          class="goods-item"
          :class="{ selected: currentGoodsIndex == index }"
          v-for="(item, index) in 50"
          :key="index"
          @click="selectGoods(index)"
        >
          <img
            class="cover"
            src="https://img10.360buyimg.com/n1/jfs/t1/177695/9/14503/145057/60f3c16eE6d20723f/d857fb70f6cdb61a.jpg"
            alt=""
          />
          <dl class="goods-info">
            <dt>商品名称</dt>
            <dd class="goods-code">商品编码</dd>
            <dd>KG</dd>
            <dd class="goods-price">￥2.80</dd>
          </dl>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, watch } from 'vue'
import { useCashierStore } from '@/stores/cashier'
const sumStore = useCashierStore()

// 商品分类
const goodsClass = reactive([
  {
    className: '全部',
    classList: [
      {
        id: 1,
        className: '蔬菜',
        price: 99.99,
        count: 10,
      },
      {
        id: 2,
        className: '水果',
        price: 99.99,
        count: 10,
      },
    ],
  },
  {
    className: '热卖商品',
    classList: [
      {
        id: 1,
        className: '蔬菜1',
        price: 99.99,
        count: 10,
      },
      {
        id: 2,
        className: '水果1',
        price: 99.99,
        count: 10,
      },
    ],
  },
  {
    className: '推荐商品',
    classList: [
      {
        id: 1,
        className: '蔬菜2',
        price: 99.99,
        count: 10,
      },
      {
        id: 2,
        className: '水果2',
        price: 99.99,
        count: 10,
      },
    ],
  },
  {
    className: '折扣商品',
    classList: [
      {
        id: 1,
        className: '蔬菜3',
        price: 99.99,
        count: 10,
      },
      {
        id: 2,
        className: '水果3',
        price: 99.99,
        count: 10,
      },
    ],
  },
  {
    className: '预售商品',
    classList: [
      {
        id: 1,
        className: '蔬菜4',
        price: 99.99,
        count: 10,
      },
      {
        id: 2,
        className: '水果4',
        price: 99.99,
        count: 10,
      },
    ],
  },
])

// 当期选中的分类
const currentClassIndex = ref(0)

// 选中类型
const selectClass = (index) => {
  currentClassIndex.value = index
  currentGoodsClassIndex.value = 0
}

// 当期选中的分类
const currentGoodsClassIndex = ref(0) // 当期选中的商品类型

// 选中商品类型
const selectGoodsClass = (index) => {
  currentGoodsClassIndex.value = index
}

const searchKey = ref('') // 搜索关键字
watch(searchKey, (newVal) => {
  console.log(newVal)
})

const currentGoodsIndex = ref(-1) // 当期选中的商品

// 选中商品
const selectGoods = (index) => {
  currentGoodsIndex.value = index
}

const goodsClassBox = ref(null) // 商品分类盒子
const goodsClassBoxHeight = ref(0) // 商品分类盒子高度

const eventWinResize = () => {
  goodsClassBoxHeight.value = goodsClassBox.value.offsetHeight + 15
}

onMounted(() => {
  eventWinResize() // 初始化
  window.addEventListener('resize', eventWinResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', eventWinResize)
})
</script>

<style lang="scss" scoped>
.goods-container {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  .goods-class-box {
    width: 100%;
    box-sizing: border-box;
    background-color: var(--page-main-color);
    border-radius: var(--border-radius);
    padding: 10px;
    margin-bottom: 15px;
    user-select: none;
  }
  .goods-class {
    display: flex;
    flex-wrap: wrap;
    .class-item {
      display: flex;
      padding: 5px 10px;
      background-color: var(--page-main-color);
      border-radius: var(--border-radius);
      border: 1px solid var(--border-default-color);
      border-radius: var(--border-centre-radius);
      color: var(--font-increase-color);
      cursor: pointer;
      margin: 0 10px 5px 0;
      &.selected {
        color: var(--font-activation-reverse-color);
        background-color: var(--menu-activation-color);
        border: 1px solid var(--border-activation-color);
      }
    }
  }
  .goods-item-class {
    display: flex;
    flex-wrap: wrap;
    .goods-item {
      display: flex;
      padding: 5px 10px;
      color: var(--font-increase-color);
      cursor: pointer;
      margin: 0 10px 5px 0;
      position: relative;
      &.selected {
        color: var(--font-activation-color);
        &:before {
          content: '';
          display: block;
          background-image: url('@/assets/image/cashier/arrow-up-icon.png');
          background-size: 100% 100%;
          position: absolute;
          width: 13px;
          height: 6px;
          left: 50%;
          bottom: 0;
          transform: translateX(-50%);
        }
      }
    }
  }

  .goods-list {
    width: 100%;
    height: calc(100% - 100px);
    box-sizing: border-box;
    background-color: var(--page-main-color);
    border-radius: var(--border-radius);
    padding: 10px;
    display: flex;
    flex-direction: column;
  }
  .goods-search {
    width: 100%;
    background-color: var(--input-default-background-colour);
    box-sizing: border-box;
    padding: 5px 20px;
    border-radius: 30px;
    position: relative;
    margin-bottom: 15px;
    flex-shrink: 0;
    .search-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-550%, -50%);
    }
    .input-obj {
      width: 100%;
      height: 35px;
      border: none;
      background-color: transparent;
      text-align: center;
      font-size: 14px;
    }
  }
  .goods-list-box {
    width: 100%;
    height: calc(100% - 20px);
    overflow-y: auto;
    display: flex;
    flex-wrap: wrap;
    user-select: none;
    .goods-add {
      padding: 10px;
      box-sizing: border-box;
      background-color: var(--default-background-grey-colour);
      border-radius: var(--border-centre-radius);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      margin: 0 10px 10px 0;
      width: calc(20% - 10px + (10 / 5) * 1px);
      min-width: 180px;
      flex-shrink: 0;
      height: 80px;
      cursor: pointer;
      font-size: 12px;
      font-family: 'MiSans-Bold';
      font-weight: bold;
      .add-icon {
        margin-bottom: 5px;
      }
    }
    .goods-item {
      padding: 8px;
      box-sizing: border-box;
      background-color: var(--default-background-grey-colour);
      border-radius: var(--border-centre-radius);
      display: flex;
      justify-content: flex-start;
      align-items: center;
      margin: 0 10px 10px 0;
      width: calc(20% - 10px + (10 / 5) * 1px);
      min-width: 180px;
      height: 80px;
      flex-shrink: 0;
      cursor: pointer;
      &.selected {
        background-color: var(--default-background-light-colour);
      }
      &:nth-child(5n + 0) {
        margin-right: 0;
      }
      .cover {
        width: 65px;
        height: 65px;
        border-radius: var(--border-small-radius);
        object-fit: cover;
        margin-right: 5px;
        flex-shrink: 0;
      }
      .goods-info {
        width: calc(100% - 65px - 5px);
        height: 65px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        dt {
          font-size: 12px;
          font-family: 'MiSans-Bold';
          font-weight: bold;
          white-space: nowrap; /* 不换行 */
          overflow: hidden; /* 隐藏超出的内容 */
          text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
          color: var(--font-increase-color);
        }
        dd {
          font-size: 12px;
          color: var(--font-light-colour);
          zoom: 0.8;
          &.goods-code {
            white-space: nowrap; /* 不换行 */
            overflow: hidden; /* 隐藏超出的内容 */
            text-overflow: ellipsis; /* 用省略号表示被隐藏的部分 */
          }
          &.goods-price {
            font-size: 12px;
            font-family: 'MiSans-Bold';
            font-weight: bold;
            color: var(--warn-color);
          }
        }
      }
    }
  }
}
</style>
