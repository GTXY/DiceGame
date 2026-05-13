/**
 * 常用常量
 * @Author GTXY
 * @DateTime 2020.04.10
 * @version 1.0
 */
'use strict';

// 响应返回码
const RETURN_CODE = {
	SUCCESS_ONE: '0',
	SUCCESS_SIX: '000000',
	ACTION_SUCCESS: 'ACTION_SUCCESS',
	ACTION_FAILD: 'ACTION_FAILD',
	EXIST: 'EXIST'
}

// 常用正则表达式（控制输入用）
const REG_EXP = {
  NUMBER: /^[0-9]{0,7}$/,
  MOBILENO: /^[1][3-9][0-9]{9}$/,
	TELEPHONE: /^[1]([3-9][0-9]{0,9})?/,
	BANK_CARD_NO: /^[0-9]{0,19}/
}

// 省份列表
const PROVINCE_ARRAY = ['京', '津', '沪', '冀', '豫', '云', '辽', '黑', '湘', '皖', '鲁', '新', '苏', '浙', '赣', '鄂', '桂', '甘', '晋', '蒙', '陕', '吉', '闽', '贵', '粤', '川', '青', '藏', '琼', '', '宁', '渝', '使', '领', '警', '港', '澳', '台']

// 微信APPID
const WX_APPID = 'wxa0f88b3a37f54c65'

export default {
	RETURN_CODE,
	REG_EXP,
	PROVINCE_ARRAY,
  WX_APPID
}