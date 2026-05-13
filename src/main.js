import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import axios from 'axios'
import Utils from './assets/js/utils.js'
import Public from './assets/js/public.js'
import Constants from './constants'
import 'amfe-flexible'
import './assets/css/common.css'

// 挂载全局配置模块
Vue.prototype.$axios = axios
Vue.prototype.$utils = Utils
Vue.prototype.$public = Public
Vue.prototype.$constants = Constants

Vue.config.productionTip = false

// 引入vant组件库
import Vant from 'vant'
import 'vant/lib/index.css'
Vue.use(Vant)

const VueInstance = new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')

window.VueApp = VueInstance
