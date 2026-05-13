# DiceGame（三骰猜大小 · H5）

基于 **Vue 2** 的移动端单页应用：三颗骰子点数之和判断「大 / 小 / 围」，带筹码押注、历史路单与开局统计展示。工程由 **Vue CLI 5** 搭建，样式按 **375 设计稿** 做 **px → rem** 适配，适合在手机浏览器或 WebView 中访问。

> `package.json` 中项目名为 `dice`；仓库目录常用名 **DiceGame**。旧版 README 标题「zemujia-h5」与当前业务不一致，已以本说明为准。

---

## 功能概览

| 模块 | 说明 |
|------|------|
| 骰子展示 | 三颗骰子用 CSS 模拟点数面；掷骰时有短动画再定格结果。 |
| 押注 | 选择「大」或「小」，用筹码按钮累加押注金额（50～10000），可一键重置。 |
| 规则 | 三颗点数**不全相同**时：点数之和 **≤10 为小**，**>10 为大**；**三点相同为「围」**，庄家通吃（押注方输）。 |
| 本金 | 首次进入在弹窗中填写起始资金；本金 **低于 100** 时判定无法继续，界面显示「游戏结束」。 |
| 历史与比例 | 最近约 **20** 条开牌记录横向展示；「大 / 小」旁显示自开局以来累计出现的百分比（进入主界面前会先跑一段初始化统计）。 |

当前核心玩法集中在 `src/views/MainView.vue`，**不依赖后端接口**即可完成演示。`axios`、`Public.get/post` 等保留为通用 H5 基建，便于后续接真实 API。

---

## 技术栈

- **框架**：Vue 2.6、Vue Router 3、Vuex 3（`vuex-persistedstate` 持久化部分状态）
- **UI**：Vant 2
- **样式**：Less、`amfe-flexible` + `postcss-plugin-px2rem`（`rootValue: 37.5`）
- **网络**：axios 0.19、vue-axios（全局 `Vue.prototype.$axios`）
- **其他**：better-scroll、vue-video-player、vconsole 等依赖在 `package.json` 中列出，可按需使用

---

## 环境要求

- **Node.js**：建议 LTS（与 Vue CLI 5 兼容的版本，如 16.x / 18.x）
- **包管理**：npm（随仓库附带 `package-lock.json`）

---

## 安装与本地运行

```bash
npm install
```

默认开发服务器（与 `npm run serve` 等价）：

```bash
npm run serve
```

使用 **dev 模式**（读取 `.env.dev`，见下文）：

```bash
npm run dev
```

浏览器访问终端里提示的本地地址（一般为 `http://localhost:8080`）。

---

## 构建与多环境脚本

| 命令 | 说明 |
|------|------|
| `npm run build` | 默认 production 构建，输出到 `dist/` |
| `npm run prod` | `build --mode prod`，使用 `.env.prod` |
| `npm run test` | `build --mode test`；可按需新增 `.env.test`（仓库当前未包含该文件） |
| `npm run lint` | ESLint 检查 |

`vue.config.js` 中 `publicPath: './'`，便于静态资源以**相对路径**部署到任意子目录。

---

## 环境变量

通过 **Vue CLI** 约定变量 `VUE_APP_*` 注入前端（参见各 `.env*` 文件）：

- **`VUE_APP_BASE_URL`**：`Public.get` / `Public.post` 拼接请求前缀时使用。  
  - 根目录 `.env` 示例为相对路径 `../`  
  - **`.env.dev`** 中为 `/proxy/`，配合开发服务器代理转发到后端
- **`VUE_APP_ENV`** / **`NODE_ENV`**：区分 development / production 等

修改接口根地址时，同步改 `.env*` 或 `vue.config.js` 中的代理即可。

---

## 开发联调（反向代理）

`vue.config.js` 的 `devServer.proxy` 将前缀 **`/proxy`** 转发到后端（`pathRewrite` 去掉 `/proxy`）。本地开发时请求走同源 `/proxy/...`，避免浏览器跨域。

更换后端地址时，编辑 `vue.config.js` 里对应 `target` 即可。

---

## 源码结构（简要）

```
DiceGame/
├── public/              # 静态入口与公共资源
├── src/
│   ├── assets/          # 样式、图片、公共 JS（utils、public）
│   ├── components/      # 业务/通用组件（如 FooterView）
│   ├── constants/       # 常量（返回码、正则、微信 AppId 等）
│   ├── router/          # 路由（当前仅 `/` → MainView）
│   ├── store/           # Vuex 全局状态
│   ├── views/MainView.vue  # 骰子游戏主界面
│   ├── App.vue
│   └── main.js          # 入口：Vant、flexible、全局挂载
├── vue.config.js        # 构建、PostCSS、devServer 代理
└── package.json
```

---

## 其他说明

- **Vue CLI 配置**：自定义构建行为见 [Vue CLI 配置参考](https://cli.vuejs.org/config/)。
- **历史命名**：若从旧仓库迁移，注意将文档与部署脚本中的「zemujia-h5」统一为当前项目名称，避免混淆。
