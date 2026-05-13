<template>
  <div id="app">
		<router-view :key="$route.path" class="router-view"></router-view>
		<van-overlay :show="GlobalLoading" class="loading-container">
			<div class="loading"><van-loading /></div>
		</van-overlay>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import { Loading, Overlay } from 'vant'
export default {
  name: 'App',
	components: {
		[Loading.name]: Loading,
		[Overlay.name]: Overlay
	},
	computed: {
		...mapState([
			'GlobalLoading'
		])
	},
	watch: {
    $route (to, from) {
      // 设置路由信息
      window.VueApp.$store.commit('setRoute', { from, to })
    }
  }
}
</script>