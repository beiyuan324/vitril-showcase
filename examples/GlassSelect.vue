<script setup>
import { ref } from 'vue'
import { GlassSelect } from '@beiyuan324/vitril'

const quality = ref('high')
const options = [
  { value: 'normal', label: '标准 · 128 kbps' },
  { value: 'high', label: '高清 · 320 kbps' },
  { value: 'lossless', label: '无损 · FLAC' },
]
</script>

<template>
  <GlassSelect v-model="quality" label="音质" :options="options" />
</template>
