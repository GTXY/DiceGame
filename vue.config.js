const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: './',
  devServer: {
    proxy: { // 配置反向代理用于与后端接口进行联调
      '/proxy': {
        // 'target': 'https://www.zemujia.com/',
        'target': 'http://1.95.7.214:20201/',
        'changeOrigin': true,
        'pathRewrite': {
          '^/proxy': ''
        }
      }
    }
  },
  css: {
    loaderOptions: {
      postcss: {
        postcssOptions: {
          plugins: [
            require('autoprefixer')({ // 配置使用 autoprefixer
              // browsers: ['last 20 versions'],
              overrideBrowserslist: ['last 20 versions'] // 记得这里要把 browsers 改为 overrideBrowserslist，autoprefixer 新版本的写法有变
            }),
            require('postcss-plugin-px2rem')({ // 配置使用 postcss-plugin-px2rem 把 px 单位转成 rem，当然项目 main.js 中要相应 import 'amfe-flexible' 作为移动端的自适应解决方案
              rootValue: 37.5,
              unitPrecision: 8,
              propWhiteList: [],
              propBlackList: [],
              selectorBlackList: [],
              ignoreIdentifier: false,
              replace: true,
              mediaQuery: false,
              minPixelValue: 0
            })
          ]
        }
      }
    }
  }
})
