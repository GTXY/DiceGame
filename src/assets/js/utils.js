/**
 * 常用工具方法
 * @Author YNET
 * @DateTime 2020.4.22
 * @version 1.0
 */
'use strict'

export default class Utils {

  /**
   * 判断是否为微信环境
   */
  static isWeChat() {
    let UA = typeof window !== 'undefined' && window.navigator.userAgent.toLowerCase()
    return UA.match(/MicroMessenger/i) == 'micromessenger'
  }

  /**
   * 判断是否为Android系统
   */
  static isAndroid() {
    let UA = typeof window !== 'undefined' && window.navigator.userAgent.toLowerCase()
    return UA && UA.indexOf('android') > 0
  }

  /**
   * 判断是否为IOS系统
   */
  static isIOS() {
    let UA = typeof window !== 'undefined' && window.navigator.userAgent.toLowerCase()
    return UA && /iphone|ipad|ipod|ios/.test(UA)
  }

  /**
   * 判断手机号码格式是否正确
   */
  static isMobile(mobile) {
    let reg = new RegExp(/^[1][3-9][0-9]{0,9}$/)
    return reg.test(mobile)
  }
  
  /**
   * 手机号掩码
   * @param {String} mobile 需要掩码的手机号
   */
  static formtMobileNo(mobile) {
    return `${mobile.substring(0, 3)} **** ${mobile.substr(-4)}` 
  }

  /**
   * 格式化银行卡
   * @param n 需要格式化的银行卡
   * @return String 格式化后的银行卡
   */
  static formatBankCardNo(n) {
    let t = ""
    for (let i = 0; i < n.length; i++) {
      t += n[i] + ((i + 1) % 4 == 0 && (i + 1) != n.length ?
        " " : "")
    }
    return t
  }

  /**
   * 获取浏览器地址参数
   * @param  	{String} key 		传入的参数名
   * @return 	{String} value     	获取的参数值
   */
  static getQueryString(key) {
    let reg = new RegExp("(^|&)" + key + "=([^&]*)(&|$)")
    let r = window.location.search.substr(1).replace(/&amp;/g, '&').match(reg)
    if (r != null) {
      return decodeURIComponent(r[2])
    }
    return ''
  }
  
  /**
   * 格式化时间戳
   * @param   {String}    timestamp   时间戳
   * @param   {String}    formatDate  格式化类型
   * @return  {String}    dateString  格式化后的时间字符串
   */
  static formatDateTime (timestamp, formatDate) {
    if (isNaN(parseFloat(timestamp))) {
      return '日期格式不正确'
    }
    let date = new Date(timestamp)
    let y = date.getFullYear()
    let m = date.getMonth() + 1
    m = m < 10 ? ('0' + m) : m
    let d = date.getDate()
    d = d < 10 ? ('0' + d) : d
    let h = date.getHours()
    h = h < 10 ? ('0' + h) : h
    let minute = date.getMinutes()
    let second = date.getSeconds()
    minute = minute < 10 ? ('0' + minute) : minute
    second = second < 10 ? ('0' + second) : second
    let dateString
    if (formatDate == 'longDate') {
      dateString = y + '-' + m + '-' + d + ' ' + h + ':' + minute + ':' + second
    } else if(formatDate == 'shortDate') {
      dateString = y + '-' + m + '-' + d
    } else if(formatDate == 'date') {      
      dateString = y + '' + m + '' + d
    } else if(formatDate == 'time') {
      dateString = h + '' + minute + '' + second
    }
    console.log('日期：' + dateString)
    return dateString
  }

  /**
   * 获取cookie
   * @param {String} name cookie名称
   * @returns 
   */
  static getCookie (name) {
    var cookieArray = document.cookie.split(';') // 分割所有cookie
    for(var i = 0; i < cookieArray.length; i++) {
      var cookiePair = cookieArray[i].split('=') // 分割键值对
      if(name == cookiePair[0].trim()) { // 找到名称匹配的cookie
        return decodeURIComponent(cookiePair[1]) // 返回cookie的值，并进行解码
      }
    }
    return '' // 如果没有找到，返回空字符串
  }

  /**
   * 删除cookie
   * @param {String} name cookie名称
   */
  static deleteCookie (name) {
    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/'
  }
  
}