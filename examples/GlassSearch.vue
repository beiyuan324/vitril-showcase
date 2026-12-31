<script setup>
import { ref } from 'vue'
import { GlassSearch } from '@beiyuan324/vitril'

const picked = ref('')
const layers = [
  { value: 'song', label: '歌曲', items: [{ value: 'blue', label: 'Blue Hour', keywords: ['蓝调'] }] },
  { value: 'list', label: '歌单', items: [{ value: 'night', label: '夜间蓝调' }] },
]
</script>

<template>
  <GlassSearch label="搜索曲库" :layers="layers" empty="没有匹配项" :layers-after="300"
    :placeholder="picked || '试试搜索「蓝调」'" :on-action="item => picked = item.label" />
</template>
