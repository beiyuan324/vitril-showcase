<script setup>
import { ref } from 'vue'
import { GlassFileUpload } from '@beiyuan324/vitril'

const message = ref('')
function select({ accepted, rejected }) {
  const reasons = { size: '超过 5 MB', type: '格式不支持', count: '只能选择一张' }
  message.value = rejected.length ? reasons[rejected[0].reason] : accepted[0]?.name
}
</script>

<template>
  <div class="picker">
    <GlassFileUpload label="选择或拖入封面" description="PNG 或 JPEG，最大 5 MB，仅本地选择。"
      drop accept="image/png,image/jpeg" :max-bytes="5 * 1024 * 1024" :max-files="1" @select="select" />
    <output>{{ message }}</output>
  </div>
</template>

<style scoped>
.picker { width: 100%; overflow-wrap: anywhere; font-size: 14px; }
output { display: block; margin-top: 8px; }
</style>
