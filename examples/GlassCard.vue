<script setup>
import { ref } from 'vue'
import { GlassCard, RangeSlider } from '@beiyuan324/vitril'

const tint = ref(45)
</script>

<template>
  <GlassCard class="surface" :tint="tint / 100" :shadow="false">
    <RangeSlider v-model="tint" :min="15" :max="95" label="着色强度" />
  </GlassCard>
</template>

<style scoped>
.surface { width: 100%; padding: 22px; }
</style>
