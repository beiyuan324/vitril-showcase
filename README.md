# Vitril Showcase

[在线体验](https://beiyuan324.github.io/vitril-showcase/) · [Vitril 组件源码与安装指南](https://github.com/beiyuan324/vitril)

在播放器里体验 Vue 3 液态玻璃组件，或从组件画廊查找独立示例。

- 播放器用 Web Audio 在本地合成三首短曲。可直接选曲、拖动进度，在控制中心调节音量、静音、循环和背景亮度。
- 外观面板可调节模糊、着色和明暗主题。可切换两张预设背景，或选取一张本地 JPG、PNG、WebP 图片。图片只在当前页面使用。
- 画廊按操作与导航、输入与表单、选择与调节、菜单与浮层、状态与反馈、内容与动效分类。输入中文名或组件名可跨分类搜索。每页最多挂载 6 个示例。
- 每个示例的「源码」弹窗都可以复制完整 Vue 单文件组件。异步保存、归档和网络状态在本地模拟，文件选择示例不上传文件。
- 默认使用轻量渲染。支持 WebGL 2 时，可开启光学折射，再按住滑块、拖动分段选择或操作按钮。切换渲染模式会重新挂载示例，保留播放器状态。

## 本地开发

使用 Node.js 24。体验站和 Vitril 源码仓库放在同一父目录，组件仓库的目录名为 `Vitril`。已有这两个仓库时，跳过克隆步骤。

```sh
gh repo clone beiyuan324/vitril Vitril
gh repo clone beiyuan324/vitril-showcase vitril-showcase
cd vitril-showcase
npm --prefix ../Vitril ci
npm ci
npm run dev
```

`npm run dev` 和 `npm run build` 启动前都会调用相邻仓库的 `build:package`。Vite 将 `vitril` 和 `vitril/style.css` 指向生成的 `../Vitril/packages/vue/dist/`，并与组件共用 Vue 运行时。修改组件库后重启开发服务即可重新打包。体验站的静态输出位于 `dist/`。

复制示例到其他项目时，使用 [Vitril 本地包](https://github.com/beiyuan324/vitril/tree/main/packages/vue) 并在应用入口引入 `vitril/style.css`。如果采用组件仓库的源码复制方案，将示例的导入路径改为项目中 `components/liquid-glass` 的实际路径，按上游安装指南配置样式和 JSX。

## 添加示例

在 `examples/` 下创建与导出名相同的 Vue 文件，在 `catalog.js` 对应分类中填写组件名、标题和操作提示。画廊直接加载这个文件和它的原始文本，预览和复制共用同一份实现。

## 部署

推送到 `main` 或手动触发 Pages 工作流时，Actions 会分别检出体验站和固定提交的公开 Vitril 仓库，安装两边的依赖并部署 `showcase/dist/`。升级组件时，同步更新 [工作流](.github/workflows/pages.yml) 中组件仓库的 `ref` 和 [许可信息](public/NOTICE.txt)。不需要 GitHub Packages 令牌。

两张风景背景由 OpenAI ImageGen 生成。组件、图标和字体的许可信息见 [NOTICE](public/NOTICE.txt)。
