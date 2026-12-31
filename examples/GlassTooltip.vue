<script setup>
import { ref } from 'vue'
import { GlassTooltip, GlassButton } from '@beiyuan324/vitril'

const pinned = ref(false)
</script>

<template>
  <GlassTooltip :text="pinned ? '恢复正常排序' : '让这首歌排在最前面'">
    <GlassButton :aria-pressed="pinned" @click="pinned = !pinned">
      {{ pinned ? '取消置顶' : '置顶' }}
    </GlassButton>
  </GlassTooltip>
</template>
