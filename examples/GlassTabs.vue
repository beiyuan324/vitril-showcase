<script setup>
import { ref } from 'vue'
import { GlassTabs } from '@beiyuan324/vitril'

const period = ref('week')
const options = [
  { value: 'day', label: '日' },
  { value: 'week', label: '周' },
  { value: 'month', label: '月' },
]
</script>

<template>
  <GlassTabs v-model="period" :options="options" size="lg" aria-label="统计周期" />
</template>
