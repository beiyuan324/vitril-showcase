<script setup>
import { ref } from 'vue'
import { GlassAlert, GlassButton } from '@beiyuan324/vitril'

const online = ref(false)
</script>

<template>
  <GlassAlert style="width: 100%" :variant="online ? 'success' : 'warning'" announce="polite"
    :title="online ? '已联网' : '离线模式'">
    {{ online ? '可以同步播放记录' : '仅播放本地歌曲' }}
    <template #actions>
      <GlassButton size="sm" @click="online = !online">{{ online ? '断开' : '连接' }}</GlassButton>
    </template>
  </GlassAlert>
</template>
