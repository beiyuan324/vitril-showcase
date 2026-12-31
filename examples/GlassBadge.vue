<script setup>
import { ref } from 'vue'
import { GlassBadge } from '@beiyuan324/vitril'

const available = ref(true)
</script>

<template>
  <button class="status" :aria-pressed="available" aria-label="切换在线状态" @click="available = !available">
    <GlassBadge :text="available ? '在线' : '离开'" :dot-color="available ? '#58e6a1' : '#ffc570'" />
  </button>
</template>

<style scoped>
.status { display: grid; place-items: center; padding: 12px; border: 0; background: transparent; cursor: pointer; }
</style>
