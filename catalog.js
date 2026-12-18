export const categories = [
  {
    label: '操作与导航',
    items: [
      ['GlassSlideToConfirm', '滑动确认', '拖到底解锁，提前松手会回弹。'],
      ['GlassButton', '玻璃按钮', '轻点加入歌单，再点一次移除。'],
      ['GlassTabs', '分段选择', '拖动高亮，或用左右方向键切换周期。'],
      ['GlassActionButton', '异步按钮', '点击保存，观察等待和完成时的变化。'],
      ['GlassButtonGroup', '按钮组', '用加减号缩放，点击百分比复位。'],
      ['GlassPagination', '分页', '翻页切换章节，试试首尾两页。'],
    ],
  },
  {
    label: '输入与表单',
    items: [
      ['GlassCombobox', '组合框', '输入城市名的一部分，再用方向键选择。'],
      ['GlassInput', '文本输入', '编辑歌单名称，或一键清空。'],
      ['GlassFormField', '表单校验', '先输入一个字，再补全昵称。'],
      ['GlassNumberInput', '数字输入', '输入大于 90 的数，移开焦点后查看结果。'],
      ['GlassPasswordInput', '密码输入', '点眼睛显示演示口令，移开焦点重新隐藏。'],
      ['GlassFileUpload', '文件选择', '选择文件或拖入图片，查看本地筛选结果。'],
    ],
  },
  {
    label: '选择与调节',
    items: [
      ['RangeSlider', '范围滑块', '拖动滑块，或用方向键微调音量。'],
      ['Switch', '开关', '轻点或左右拖动，切换播放偏好。'],
      ['Checkbox', '复选框', '勾选多个曲风，也可以直接点文字。'],
      ['GlassSelect', '下拉选择', '展开列表，选择一种播放音质。'],
      ['GlassSearch', '分组搜索', '搜索「蓝调」，从歌曲和歌单中选择。'],
      ['GlassDateReel', '时间滚轮', '滚动选择小时和分钟，分钟以 5 为步长。'],
    ],
  },
  {
    label: '菜单与浮层',
    items: [
      ['GlassMenu', '多级菜单', '勾选循环，或打开子菜单更换歌单。'],
      ['GlassDropdownMenu', '下拉菜单', '切换排序方式，观察菜单如何收回。'],
      ['GlassPopover', '气泡面板', '在弹出的面板中切换提醒。'],
      ['GlassDialog', '对话框', '重命名歌单，按 Esc 放弃修改。'],
      ['GlassConfirmDialog', '确认对话框', '试试取消、确认，再恢复歌单。'],
      ['GlassTooltip', '工具提示', '悬停或用 Tab 聚焦，点击切换置顶状态。'],
    ],
  },
  {
    label: '状态与反馈',
    items: [
      ['GlassToaster', '叠放通知', '连点几次，展开通知或滑动关闭。'],
      ['GlassProgress', '进度条', '每次增加 20%，完成后可重置。'],
      ['GlassAlert', '状态提示', '切换模拟网络状态，比较提示样式。'],
      ['GlassBadge', '状态徽标', '点击徽标，在在线和离开之间切换。'],
      ['GlassSkeleton', '骨架屏', '关闭模拟加载，查看曲目信息。'],
      ['GlassEmpty', '空状态', '添加一首歌，再移除它。'],
    ],
  },
  {
    label: '内容与动效',
    items: [
      ['GlassTable', '数据表格', '按节拍快慢重新排列曲目。'],
      ['GlassCard', '玻璃卡片', '改变着色强度，对比背景透过卡片的效果。'],
      ['GlassAccordion', '折叠面板', '展开标题，比较两种渲染模式。'],
      ['GlassCarousel', '轮播', '左右拖动卡片，也可用方向键翻页。'],
      ['GlassCounter', '数字动效', '连续点击，观察数字跨过千位的变化。'],
      ['GlassReveal', '标签展开', '点按图标，让文字从旁边展开或收起。'],
    ],
  },
]

// 全部视图交错展示各类示例，让第一页就能试到每种交互。
export const samples = categories.flatMap(({ label, items }) =>
  items.map(([id, title, hint], order) => ({ id, title, hint, category: label, order })),
).sort((a, b) => a.order - b.order)
