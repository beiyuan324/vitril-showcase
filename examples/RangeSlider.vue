<script setup>
import { ref } from 'vue'
import { RangeSlider } from '@beiyuan324/vitril'

const volume = ref(62)
</script>

<template>
  <RangeSlider v-model="volume" label="音量" size="lg" color="#389cff" />
</template>
