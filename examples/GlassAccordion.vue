<script setup>
import { GlassAccordion } from '@beiyuan324/vitril'

const items = [
  { value: 'css', label: '轻量模式', description: '使用 CSS 渲染玻璃，默认开启。' },
  { value: 'optics', label: '光学折射', description: '使用 WebGL 2 模拟透镜折射。' },
]
</script>

<template>
  <GlassAccordion :items="items" variant="tiles" />
</template>
