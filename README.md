# Vitril Showcase

[打开在线体验站](https://beiyuan324.github.io/vitril-showcase/)

在音乐播放器、控制中心和外观设置中试用 Vue 3 液态玻璃组件。组件画廊按基础、表单、调节和浮层分组，共 16 个实例。

- 点击播放后，浏览器用 Web Audio 在本地合成三首短曲。音量和循环开关与控制中心同步。
- 选择左下角缩略图更换背景。在外观面板拖动滑块，调节玻璃模糊和着色。
- 默认使用轻量渲染。支持 WebGL 2 时，可打开光学折射，再按住滑块或切换按钮查看变化。

## 开发

使用 Node.js 24。仓库包含预编译的浏览器组件模块，运行展示站无需访问组件源码仓库。

```sh
npm ci
npm run dev
npm run build
```

推送到 `main` 后，GitHub Actions 自动构建并部署到 GitHub Pages。

## 更新组件

维护者在同级目录 `../Vitril` 安装组件仓库锁定的依赖，或用 `VITRIL_ROOT` 指向该工作区。运行 `npm run sync` 更新 `vendor/` 和 `public/NOTICE.txt`，再构建展示站。初始组件版本为 `2358b9c`。

两张风景背景由 OpenAI ImageGen 生成。组件、图标和字体的许可信息见 [NOTICE](public/NOTICE.txt)。
