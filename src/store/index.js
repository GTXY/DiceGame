import Vue from 'vue'
import Vuex from 'vuex'
import createPersistedState from "vuex-persistedstate"

Vue.use(Vuex)

export default new Vuex.Store({
	state: {
		// 全局Loading标识
		GlobalLoading: false,
		// 用户登录信息
		userInfo: {},
		// 来源页面
		fromPage: '',
		// 目标页面
		toPage: ''
	},
	mutations: {
		showLoading (state) {
			state.GlobalLoading = true
		},
		hideLoading (state) {
			state.GlobalLoading = false
		},
		// 设置用户信息
    setUserInfo (state, data) {
      state.userInfo = data
    },
    // 重置用户信息
    resetUserInfo (state) {
      state.userInfo = {}
    },
		// 设置上一个路由与下一个路由的名称
		setRoute (state, $route) {
			state.fromPage = $route.from.name
			state.toPage = $route.to.name
		}
	},
	actions: {},
	plugins: [
		createPersistedState()
	],
	modules: {}
})