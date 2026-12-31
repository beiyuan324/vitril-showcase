<script setup>
import { GlassToaster, GlassButton, createToaster } from '@beiyuan324/vitril'

const notify = createToaster()
let count = 0
function send() {
  notify.success('已加入播放队列', { description: '第 ' + ++count + ' 首歌曲' })
}
</script>

<template>
  <GlassButton @click="send">
    发送通知
  </GlassButton>
  <GlassToaster :toaster="notify" side="bottom" align="center" title="通知"
    :labels="{ less: '收起', clear: '清空', dismiss: '关闭' }" />
</template>
