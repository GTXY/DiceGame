<template>
  <div class="footer-container" :class="{ transparent: current === 'VedioView' }">
    <footer>
      <ul>
        <li :class="{ current: current === 'MainView' }" @click="toPage('MainView')">首页</li>
        <li :class="{ current: current === 'VedioView' }" @click="toPage('VedioView')">视频</li>
        <li @click="toPage('ReportView')"><span class="report-btn">我要尽调</span></li>
        <li :class="{ current: current === 'NewsView' }" @click="toPage('NewsView')">资讯</li>
        <li :class="{ current: current === 'UserView' }" @click="toPage('UserView')">我的</li>
      </ul>
    </footer>
  </div>
</template>

<script>
export default {
  props: {
    current: {
      type: String,
      default: 'MainView'
    }
  },
	methods: {
    /**
     * 跳转一级菜单
     * @param {String} name 路由名字
     */
    toPage (name) {
      if (this.$route.name !== name) {
        this.$router.push({ name })
      }
    }
	}
}
</script>

<style lang="less" scoped>
.footer-container {
  position: fixed;
  bottom: 0;
  width: 100%;
  background-color: white;
  box-shadow: 0 -5px 10px rgba(0, 0, 0, .05);
  &.transparent {
    background-color: transparent;
    li {
      color: white;
    }
  }
  footer {
    ul {
      display: flex;
      align-items: center;
      justify-content: space-evenly;
      li {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 60px;
        font-size: 16px;
        color: #7c7c7c;
        &.current {
          color: #FE4603;
        }
        .report-btn {
          padding: 6px 10px;
          background-image: linear-gradient(75deg, #F7931E, #DF2335);
          border-radius: 20px;
          color: white;
          white-space: nowrap;
        }
      }
    }
  }
}
</style>