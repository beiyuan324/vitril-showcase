<script setup>
import { ref } from 'vue'
import { GlassButton } from '@beiyuan324/vitril'

const saved = ref(false)
</script>

<template>
  <GlassButton size="lg" :aria-pressed="saved" @click="saved = !saved">
    {{ saved ? '已加入歌单' : '加入歌单' }}
  </GlassButton>
</template>
