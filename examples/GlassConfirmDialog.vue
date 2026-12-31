<script setup>
import { ref } from 'vue'
import { GlassConfirmDialog } from '@beiyuan324/vitril'

const archived = ref(false)
async function confirm() {
  await new Promise(resolve => setTimeout(resolve, 800))
  archived.value = !archived.value
}
</script>

<template>
  <GlassConfirmDialog :trigger="archived ? '恢复歌单' : '归档歌单'"
    :title="archived ? '恢复这份歌单？' : '归档这份歌单？'" description="仅更改当前示例，随时可以撤回。"
    confirm-label="确定" cancel-label="取消" pending-label="处理中" :confirm-action="confirm" />
</template>
