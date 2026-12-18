<script setup>
import { ref } from 'vue'
import { GlassDateReel } from 'vitril'

const time = ref('09:30')
</script>

<template>
  <GlassDateReel v-model="time" mode="time" label="提醒时间" locale="zh-CN"
    :hour-cycle="24" :minute-step="5" />
</template>
