<script setup>
import { ref } from 'vue'
import { GlassEmpty, GlassButton } from '@beiyuan324/vitril'

const filled = ref(false)
</script>

<template>
  <GlassEmpty v-if="!filled" title="歌单里还没有歌曲" announce>
    <template #actions><GlassButton @click="filled = true">添加 Blue Hour</GlassButton></template>
  </GlassEmpty>
  <GlassButton v-else @click="filled = false">移除 Blue Hour</GlassButton>
</template>
