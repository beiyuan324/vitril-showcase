<script setup>
import { ref } from 'vue'
import { GlassProgress, GlassButton } from '@beiyuan324/vitril'

const value = ref(40)
</script>

<template>
  <div class="progress">
    <GlassProgress :value="value" animated label="缓存进度" />
    <GlassButton @click="value = value === 100 ? 0 : value + 20">
      {{ value === 100 ? '重置进度' : '继续缓存 · ' + value + '%' }}
    </GlassButton>
  </div>
</template>

<style scoped>
.progress { width: 100%; display: grid; gap: 18px; }
button { justify-self: center; }
</style>
