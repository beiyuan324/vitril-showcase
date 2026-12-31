<script setup>
import { ref } from 'vue'
import { GlassCounter, GlassButton } from '@beiyuan324/vitril'

const count = ref(998)
</script>

<template>
  <div class="counter">
    <output><GlassCounter :value="count" locales="zh-CN" /> 次</output>
    <GlassButton @click="count++">增加播放次数</GlassButton>
  </div>
</template>

<style scoped>
.counter { display: grid; justify-items: center; gap: 14px; }
output { font-size: 28px; font-variant-numeric: tabular-nums; }
</style>
