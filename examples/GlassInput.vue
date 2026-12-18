<script setup>
import { ref } from 'vue'
import { GlassInput } from 'vitril'

const name = ref('周末随想')
</script>

<template>
  <GlassInput v-model="name" aria-label="歌单名" placeholder="输入歌单名" clear-label="清空歌单名" />
</template>
