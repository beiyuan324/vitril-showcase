# Vitril Showcase

[在线体验](https://beiyuan324.github.io/vitril-showcase/) · [Vitril 组件源码与安装指南](https://github.com/beiyuan324/vitril)

在播放器里体验 Vue 3 液态玻璃组件，或从组件画廊查找独立示例。

- 播放器用 Web Audio 在本地合成三首短曲。可直接选曲、拖动进度，在控制中心调节音量、静音、循环和背景亮度。
- 外观面板可调节模糊、着色和明暗主题。可切换两张预设背景，或选取一张本地 JPG、PNG、WebP 图片。图片只在当前页面使用。
- 画廊按操作与导航、输入与表单、选择与调节、菜单与浮层、状态与反馈、内容与动效分类。输入中文名或组件名可跨分类搜索。每页最多挂载 6 个示例。
- 每个示例的「源码」弹窗都可以复制完整 Vue 单文件组件。异步保存、归档和网络状态在本地模拟，文件选择示例不上传文件。
- 默认使用轻量渲染。支持 WebGL 2 时，可开启光学折射，再按住滑块、拖动分段选择或操作按钮。切换渲染模式会重新挂载示例，保留播放器状态。

## 本地开发

使用 Node.js 24 和有 `read:packages` 权限的 GitHub CLI 登录账号。仓库的 `.npmrc` 只将 `@beiyuan324` 作用域指向 GitHub Packages。以下命令在 PowerShell 中运行。

```powershell
gh repo clone beiyuan324/vitril-showcase vitril-showcase
Set-Location vitril-showcase
$env:NODE_AUTH_TOKEN = gh auth token
npm ci --ignore-scripts
Remove-Item Env:NODE_AUTH_TOKEN
npm run dev
```

复制示例到其他项目时，先配置相同的作用域和只读认证，安装 [`@beiyuan324/vitril`](https://github.com/users/beiyuan324/packages/npm/package/vitril)，并在应用入口引入 `@beiyuan324/vitril/style.css`。

## 添加示例

在 `examples/` 下创建与导出名相同的 Vue 文件，在 `catalog.js` 对应分类中填写组件名、标题和操作提示。画廊直接加载这个文件和它的原始文本，预览和复制共用同一份实现。

## 部署

推送到 `main` 或手动触发 Pages 工作流时，Actions 使用只读包权限和临时令牌安装锁文件指定的版本，构建并部署 `dist/`。升级组件时用 `npm install --save-exact @beiyuan324/vitril@版本号` 更新依赖和锁文件，同步核对 [许可信息](public/NOTICE.txt)。

两张风景背景由 OpenAI ImageGen 生成。组件、图标和字体的许可信息见 [NOTICE](public/NOTICE.txt)。
