<template>
  <div v-if="showMaincontainer" class="main-container">
    <div class="info">
      <van-field v-model="principal" name="当前本金" label="当前本金" maxlength="10" readonly />
      <van-field v-model="betAmount" name="押注金额" label="押注金额" maxlength="10" readonly />
      <van-divider>历史记录</van-divider>
    </div>
    <div class="history">
      <div>
        <ul>
          <li v-for="(item, index) in historyList" :key="`historyList${ index }`" :class="{ high: item === '大' }">{{ item }}</li>
        </ul>
      </div>
    </div>
    <div class="header">
      <ul>
        <li>
          <div v-show="firstDice === 1 || currentFirstDice === 1" class="one">●</div>
          <div v-show="firstDice === 2 || currentFirstDice === 2" class="two">
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="firstDice === 3 || currentFirstDice === 3" class="three">
            <p>●</p>
            <p>●</p>
            <p>●</p>
          </div>
          <div v-show="firstDice === 4 || currentFirstDice === 4" class="four">
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="firstDice === 5 || currentFirstDice === 5" class="five">
            <p><span>●</span><span>●</span></p>
            <p>●</p>
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="firstDice === 6 || currentFirstDice === 6" class="six">
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
          </div>
        </li>
        <li>
          <div v-show="secondDice === 1 || currentSecondDice === 1" class="one">●</div>
          <div v-show="secondDice === 2 || currentSecondDice === 2" class="two">
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="secondDice === 3 || currentSecondDice === 3" class="three">
            <p>●</p>
            <p>●</p>
            <p>●</p>
          </div>
          <div v-show="secondDice === 4 || currentSecondDice === 4" class="four">
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="secondDice === 5 || currentSecondDice === 5" class="five">
            <p><span>●</span><span>●</span></p>
            <p>●</p>
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="secondDice === 6 || currentSecondDice === 6" class="six">
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
          </div>
        </li>
        <li>
          <div v-show="thirdDice === 1 || currentThirdDice === 1" class="one">●</div>
          <div v-show="thirdDice === 2 || currentThirdDice === 2" class="two">
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="thirdDice === 3 || currentThirdDice === 3" class="three">
            <p>●</p>
            <p>●</p>
            <p>●</p>
          </div>
          <div v-show="thirdDice === 4 || currentThirdDice === 4" class="four">
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="thirdDice === 5 || currentThirdDice === 5" class="five">
            <p><span>●</span><span>●</span></p>
            <p>●</p>
            <p><span>●</span><span>●</span></p>
          </div>
          <div v-show="thirdDice === 6 || currentThirdDice === 6" class="six">
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
            <p><span>●</span><span>●</span></p>
          </div>
        </li>
      </ul>
    </div>
    <div class="detail">
      <div class="target">
        <div @click="currentTarget = '小'">
          <p :class="{ current: currentTarget === '小' }">小</p>
          <p>{{ lowPercent }}</p>
        </div>
        <div @click="currentTarget = '大'">
          <p :class="{ current: currentTarget === '大' }">大</p>
          <p>{{ highPercent }}</p>
        </div>
      </div>
      <div class="chip">
        <van-divider>筹码</van-divider>
        <ul>
          <li @click="betAmount = Number(betAmount) + 50"><div class="inner-circle">50</div></li>
          <li @click="betAmount = Number(betAmount) + 100"><div class="inner-circle">100</div></li>
          <li @click="betAmount = Number(betAmount) + 500"><div class="inner-circle">500</div></li>
          <li @click="betAmount = Number(betAmount) + 1000"><div class="inner-circle">1000</div></li>
          <li @click="betAmount = Number(betAmount) + 5000"><div class="inner-circle">5000</div></li>
          <li @click="betAmount = Number(betAmount) + 10000"><div class="inner-circle">10000</div></li>
        </ul>
        <p class="clear" @click="betAmount = 0">重置</p>
      </div>
    </div>
    <img class="btn" src="../assets/images/icon/icon_dice.png" @click="handleRollDice()" />
    <van-dialog v-model="showDialog" title="起始资金" @close="handleClose()">
      <van-field ref="principal" v-model="principal" />
    </van-dialog>
  </div>
  <div v-else class="none">
    <p v-if="showInit">游戏初始化中</p>
    <p v-else>游戏结束</p>
  </div>
</template>

<script>
export default {
  name: 'MainView',
  data () {
    return {
      showMaincontainer: false, // 展示主页面
      showInit: true, // 展示游戏初始化页面
      showDialog: false, // 展示弹出窗
      firstDice: null, // 第一个骰子值
      currentFirstDice: 1, // 当前第一个骰子值
      secondDice: null, // 第二个骰子值
      currentSecondDice: 1, // 当前第二个骰子值
      thirdDice: null, // 第三个骰子值
      currentThirdDice: 1, // 当前第三个骰子值
      rolling: false, // 是否正在掷骰子
      intervalTimes: 0, // 骰子跳动次数
      currentTarget: '大', // 当前押注

      principal: 0, // 当前本金
      betAmount: 0, // 押注金额
      historyList: [], // 历史记录
      totalTimes: 0, // 总的掷骰子次数
      highTimes: 0, // 开大的次数
      lowTimes: 0 // 开小的次数
    }
  },
  computed: {
    highPercent () {
      if (this.totalTimes) {
        return (this.highTimes / this.totalTimes * 100).toFixed(2) + '%'
      } else {
        return '0.00%'
      }
    },
    lowPercent () {
      if (this.totalTimes) {
        return (this.lowTimes / this.totalTimes * 100).toFixed(2) + '%'
      } else {
        return '0.00%'
      }
    }
  },
  mounted () {
    this.init()
  },
	methods: {
    /**
     * 初始化
     */
    init() {
      const ID = setInterval(() => {
        if (this.totalTimes === 1000) {
          clearInterval(ID)
          this.currentFirstDice = Math.floor(Math.random() * 6) + 1
          this.currentSecondDice = Math.floor(Math.random() * 6) + 1
          this.currentThirdDice = Math.floor(Math.random() * 6) + 1
          this.showMaincontainer = true
          this.showDialog = true
        } else {
          let firstDice = Math.floor(Math.random() * 6) + 1
          let secondDice = Math.floor(Math.random() * 6) + 1
          let thirdDice = Math.floor(Math.random() * 6) + 1
          this.totalTimes++
          if (firstDice === secondDice === thirdDice) {
            if (this.historyList.length === 20) {
              this.historyList.shift()
              this.historyList.push('围')
            } else {
              this.historyList.push('围')
            }
          } else {
            if (firstDice + secondDice + thirdDice <= 10) {
              this.lowTimes++
              if (this.historyList.length === 20) {
                this.historyList.shift()
                this.historyList.push('小')
              } else {
                this.historyList.push('小')
              }
            } else {
              this.highTimes++
              if (this.historyList.length === 20) {
                this.historyList.shift()
                this.historyList.push('大')
              } else {
                this.historyList.push('大')
              }
            }
          }
        }
      }, 1)
    },
    /**
     * 关闭弹窗
     */
    handleClose () {
      if (this.principal < 100) {
        this.showInit = false
        this.showMaincontainer = false
      }
    },
    /**
     * 掷骰子
     */
    handleRollDice () {
      if (this.principal < 100) {
        this.showInit = false
        this.showMaincontainer = false
      }
      if (!this.rolling) {
        this.rolling = true
        this.currentFirstDice = 1 // 重置第一个骰子值
        this.currentSecondDice = 1 // 重置第二个骰子值
        this.currentThirdDice = 1 // 重置第三个骰子值
        this.firstDice = null // 重置第一个骰子最终值
        this.secondDice = null // 重置第二个骰子最终值
        this.thirdDice = null // 重置第三个骰子最终值
        this.intervalTimes = 0 // 重置骰子跳动次数
  
        // 本金扣除押注金额
        this.principal = this.principal - this.betAmount
  
        const intervalId = setInterval(() => {
          // 计数骰子跳动次数
          this.intervalTimes++
  
          // 生成1-6的随机整数
          this.currentFirstDice = Math.floor(Math.random() * 6) + 1
          this.currentSecondDice = Math.floor(Math.random() * 6) + 1
          this.currentThirdDice = Math.floor(Math.random() * 6) + 1
  
          // 模拟掷骰子过程
          if (this.intervalTimes === 50) {
            clearInterval(intervalId)
            this.currentFirstDice = null
            this.currentSecondDice = null
            this.currentThirdDice = null
            this.firstDice = Math.floor(Math.random() * 6) + 1
            this.secondDice = Math.floor(Math.random() * 6) + 1
            this.thirdDice = Math.floor(Math.random() * 6) + 1
            this.rolling = false
            this.getResult()
          }
        }, 10) // 每100毫秒改变一次数字
      }
    },
    /**
     * 计算结果
     */
    getResult () {
      this.totalTimes++
      if (this.firstDice === this.secondDice === this.thirdDice) {
        this.$toast('你输了')
        if (this.historyList.length === 20) {
          this.historyList.shift()
          this.historyList.push('围')
        } else {
          this.historyList.push('围')
        }
      } else {
        if (this.firstDice + this.secondDice + this.thirdDice <= 10) {
          this.lowTimes++
          if (this.historyList.length === 20) {
            this.historyList.shift()
            this.historyList.push('小')
          } else {
            this.historyList.push('小')
          }
          if (this.currentTarget === '大') {
            this.$toast('你输了')
          } else {
            this.principal = Number(this.principal) + Number(this.betAmount * 2)
            this.$toast('你赢了')
          }
        } else {
          this.highTimes++
          if (this.historyList.length === 20) {
            this.historyList.shift()
            this.historyList.push('大')
          } else {
            this.historyList.push('大')
          }
          if (this.currentTarget === '小') {
            this.$toast('你输了')
          } else {
            this.principal = Number(this.principal) + Number(this.betAmount * 2)
            this.$toast('你赢了')
          }
        }
      }
    }
  }
}
</script>

<style lang="less" scoped>
.main-container {
  padding: 30px;
  div {
    &.info {
      .van-field {
        padding: 5px 30px;
        background-color: transparent;
        &::after {
          display: none;
        }
        /deep/ span {
          font-size: 18px;
          font-weight: bold;
          color: white;
        }
        /deep/ input {
          font-size: 18px;
          font-weight: bold;
          color: white;
          text-align: right;
        }
      }
      .van-divider {
        font-size: 20px;
        font-weight: bold;
        color: white;
      }
    }
    &.history {
      ul {
        display: flex;
        align-items: center;
        height: 30px;
        li {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: bold;
          color: white;
          &.high {
            color: #f1d751;
          }
        }
      }
    }
    &.header {
      margin: 30px 0;
      ul {
        display: flex;
        justify-content: space-between;
        li {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 80px;
          height: 80px;
          background-color: white;
          border: 3px solid #000;
          border-radius: 20px;
          div {
            font-size: 20px;
            &.one {
              display: flex;
              align-items: center;
              justify-content: center;
              height: 80px;
              color: rgb(217, 66, 25);
            }
            &.two {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 80px;
              height: 80px;
              p {
                span {
                  margin: 0 4px;
                }
              }
            }
            &.three {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              width: 80px;
              height: 60px;
              p {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 55px;
                &:nth-child(1) {
                  display: flex;
                  justify-content: flex-end;
                }
                &:nth-child(2) {
                  text-align: center;
                }
                &:nth-child(3) {
                  display: flex;
                  justify-content: flex-start;
                }
              }
            }
            &.four {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-wrap: wrap;
              width: 80px;
              height: 60px;
              p {
                span {
                  margin: 0 4px;
                  color: rgb(217, 66, 25);
                }
              }
            }
            &.five {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              width: 80px;
              height: 60px;
              p {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 55px;
                height: 20px;
                &:nth-child(1) {
                  display: flex;
                  justify-content: space-between;
                }
                &:nth-child(2) {
                  text-align: center;
                }
                &:nth-child(3) {
                  display: flex;
                  justify-content: space-between;
                }
              }
            }
            &.six {
              display: flex;
              align-items: center;
              justify-content: center;
              flex-wrap: wrap;
              width: 80px;
              height: 70px;
              p {
                span {
                  margin: 0 4px;
                }
              }
            }
          }
        }
      }
    }
    &.detail {
      div {
        &.target {
          display: flex;
          align-items: center;
          justify-content: center;
          div {
            margin: 10px;
            width: 80px;
            height: 80px;
            border-radius: 20px;
            font-size: 20px;
            font-weight: bold;
            color: white;
            box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.5);
            p {
              text-align: center;
              &:nth-child(1) {
                padding-top: 20px;
                &.current {
                  color: #f1d751;
                }
              }
              &:nth-child(2) {
                font-size: 12px;
              }
            }
          }
        }
        &.chip {
          margin-top: 20px;
          .van-divider {
            font-size: 20px;
            font-weight: bold;
            color: white;
          }
          p {
            &.clear {
              margin-top: 20px;
              text-align: center;
              font-size: 20px;
              font-weight: bold;
              color: white;
            }
          }
          ul {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            li {
              display: flex;
              align-items: center;
              justify-content: center;
              margin-top: 20px;
              width: 80px;
              height: 80px;
              background-color: #f8f8f8; /* 浅色背景 */
              border-radius: 50%; /* 圆形 */
              box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2), inset 0 -4px 8px rgba(255, 255, 255, 0.5); /* 外部阴影和内嵌高光 */
              overflow: hidden; /* 防止内嵌元素超出圆的边界 */
              .inner-circle {
                width: 60px;
                height: 60px;
                border-radius: 50%; /* 圆形 */
                box-shadow: inset 0 4px 8px rgba(0, 0, 0, 0.2); /* 内嵌阴影 */
                display: flex;
                justify-content: center;
                align-items: center;
                color: white;
                font-weight: bold;
                text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5); /* 文字阴影 */
              }
              &:nth-child(1) {
                .inner-circle {
                  background-color: #333;
                }
              }
              &:nth-child(2) {
                .inner-circle {
                  background-color: #e6c318;
                }
              }
              &:nth-child(3) {
                .inner-circle {
                  background-color: #eb8d21;
                }
              }
              &:nth-child(4) {
                .inner-circle {
                  background-color: #4CAF50;
                }
              }
              &:nth-child(5) {
                .inner-circle {
                  background-color: #4c7faf;
                }
              }
              &:nth-child(6) {
                .inner-circle {
                  background-color: #999;
                }
              }
            }
          }
        }
      }
    }
  }
  img {
    position: fixed;
    bottom: 0;
    right: 0;
    width: 100px;
  }
  .van-dialog {
    /deep/ .van-cell__title {
      display: none;
    }
    /deep/ input {
      height: 44px;
      text-align: center;
      font-size: 20px;
    }
  }
}
.none {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  color: white;
}
</style>