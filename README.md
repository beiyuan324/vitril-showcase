# Vitril Showcase

[打开在线体验站](https://beiyuan324.github.io/vitril-showcase/)

在音乐播放器、控制中心和外观设置中试用 Vue 3 液态玻璃组件。组件画廊按基础、表单、调节和浮层分组，共 16 个实例。

- 点击播放后，浏览器用 Web Audio 在本地合成三首短曲。音量和循环开关与控制中心同步。
- 选择左下角缩略图更换背景。在外观面板拖动滑块，调节玻璃模糊和着色。
- 默认使用轻量渲染。支持 WebGL 2 时，可打开光学折射，再按住滑块或切换按钮查看变化。

## 开发

使用 Node.js 24。组件和样式来自 GitHub Packages 私有包 [@beiyuan324/vitril](https://github.com/beiyuan324/vitril/pkgs/npm/vitril)。本地开发需要该包的读取权限，无需克隆组件源码仓库。

`.npmrc` 仅将 `@beiyuan324` 指向 GitHub Packages。使用已获 `read:packages` 授权的 GitHub CLI 登录后，在 PowerShell 中运行以下命令。令牌只用于安装依赖。

```powershell
$env:NODE_AUTH_TOKEN = gh auth token --hostname github.com
try { npm ci } finally { Remove-Item Env:NODE_AUTH_TOKEN }
npm run dev
```

在 Bash 中可用 `NODE_AUTH_TOKEN="$(gh auth token --hostname github.com)" npm ci` 安装。运行 `npm run build` 生成静态站点。

## 部署

推送到 `main` 后，GitHub Actions 自动构建并部署到 GitHub Pages。首次部署前，在包设置的 **Manage Actions access** 中为 `beiyuan324/vitril-showcase` 授予 **Read** 权限。工作流仅在安装依赖时使用仓库的 `GITHUB_TOKEN`。

## 更新组件

设置上述安装令牌后，运行 `npm install --save-exact @beiyuan324/vitril@<版本号>`，将占位符替换为目标版本。同步更新 `package.json` 和 `package-lock.json`，并根据包内的 `LICENSE`、`LICENSE-UPSTREAM.txt` 和 `NOTICE.txt` 更新展示站的许可信息。

两张风景背景由 OpenAI ImageGen 生成。组件、图标和字体的许可信息见 [NOTICE](public/NOTICE.txt)。
