<script setup>
import { ref } from 'vue'
import { GlassPopover, Switch } from 'vitril'

const notification = ref(true)
</script>

<template>
  <GlassPopover label="通知设置">
    <Switch v-model="notification" label="新歌提醒" />
    <template #close>完成</template>
  </GlassPopover>
</template>
