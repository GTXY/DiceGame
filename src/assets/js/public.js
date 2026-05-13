/**
 * 公共方法
 * @Author GTXY
 * @DateTime 2020.04.13
 * @version 1.0
 */
'use strict'

export default class Public {

	/**
	 * 初始化方法
	 */
	static init() {
		
	}

	/**
	 * GET请求通用请求方法
	 * @param {String} url					// 请求的接口地址
	 * @param {Object} params				// 请求参数（非必填）
	 * @param {Function} successFn	// 响应成功处理方法（必填）
	 * @param {Function} errorFn		// 响应失败处理方法（非必填）
	 */
	static get (url, params, successFn, errorFn) {

		// 组装请求参数
    url += url.includes('?') ? `&t=${ Date.now() }` : `?t=${ Date.now() }`
    if (params) {
      for (let i in params) {
        if (params[i] !== '') {
          url += `&${ i }=${ params[i] }`
        }
      }
    }

		window.VueApp.$axios({
			url: `${ process.env.VUE_APP_BASE_URL }${ url }`,
			method: 'GET'
		}).then(successFn).catch(errorFn || function() {
      // window.VueApp.$store.commit('hideLoading')
			window.VueApp.$dialog.alert({
				message: '系统异常，请稍后再试'
			})
		})

  }

	/**
	 * POST请求通用请求方法
	 * @param {String} url					// 请求的接口地址
	 * @param {Object} params				// 请求参数（非必填）
	 * @param {Function} successFn	// 响应成功处理方法（必填）
	 * @param {Function} errorFn		// 响应失败处理方法（非必填）
	 */
	static post (url, params, successFn, errorFn) {
		// 组装请求公共参数
		params ? void(0) : params = {}
		params.timestamp = Date.now()

		window.VueApp.$axios({
			url: `${ process.env.VUE_APP_BASE_URL }${ url }`,
			method: 'POST',
			data: JSON.stringify(params),
			headers: {
        'Content-Type': 'application/json'
      }
		}).then(successFn).catch(errorFn || function() {
      // window.VueApp.$store.commit('hideLoading')
			window.VueApp.$dialog.alert({
				message: '系统异常，请稍后再试'
			})
		})

  }

}
