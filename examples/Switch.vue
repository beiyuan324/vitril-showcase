<script setup>
import { ref } from 'vue'
import { Switch } from '@beiyuan324/vitril'

const enabled = ref(true)
</script>

<template>
  <Switch v-model="enabled" label="自动播放" size="lg" />
</template>
