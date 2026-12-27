# SeeYouUI Project

[SeeYouUI](https://seeuui.cn/) 的 uni-app Vue 3 示例项目。用 Git 克隆或下载模板后，在项目目录运行 `npm ci`，再用 HBuilderX 打开项目，选择运行到浏览器或微信开发者工具。请安装 SCSS 编译插件。

安装后用 Node.js 18.17 或更高版本运行 `npm run check`。这条命令会逐个检查已安装组件的 easycom 路径，包括写在父组件目录中的子组件，并核对全局主题只引入一次。

## 依赖和主题

- `package-lock.json` 锁定可复现的 npm 版本。升级时运行 `npm install --save-exact see-u-ui@latest`，检查 H5 和小程序构建后提交两个包清单。`node_modules/` 由安装生成。
- `pages.json` 使用 easycom，嵌套子组件的规则写在通用规则前面。可用组件以实际安装的版本为准。
- 全局主题只在 `App.vue` 引入一次。`uni.scss` 保留变量，避免每个组件重复输出主题。
- 当前 npm 1.3.3 的全量入口含微信编译器不支持的倒计时插槽，因此小程序走 easycom。该版全局骨架屏还会从宿主的 `@/utils/hooks/useSkeletonGlobal` 导入，模板在此路径转发到包内同一个 Hook。

## 验证本地候选包

在 [npm 构建仓库](https://github.com/seeyouui/see-u-ui-npm) 运行 `pnpm pack`。在本模板内运行 `npm install --no-save --package-lock=false ./path/to/see-u-ui.tgz`（替换为实际路径），即可试用候选包。再次运行 `npm run check`，输出中的版本和组件数应对应本地包。完成后运行 `npm ci` 恢复锁定版本。
