<script setup>
import { ref } from 'vue'
import { GlassDropdownMenu } from '@beiyuan324/vitril'

const order = ref('最近添加')
const items = ['最近添加', '播放次数', '歌曲名称'].map(label => ({
  id: label, label, action: () => order.value = label,
}))
</script>

<template>
  <GlassDropdownMenu :label="'排序 · ' + order" :items="items" />
</template>
