<script setup>
import { computed, ref } from 'vue'
import { GlassMenu } from '@beiyuan324/vitril'

const repeat = ref(false)
const queue = ref('默认列表')
const items = computed(() => [
  { id: 'repeat', kind: 'checkbox', label: '单曲循环', checked: repeat.value,
    change: checked => repeat.value = checked },
  { id: 'line', kind: 'separator' },
  { id: 'move', kind: 'sub', label: '移至歌单', items: ['清晨', '傍晚'].map(label => ({
    id: label, label, action: () => queue.value = label,
  })) },
])
</script>

<template>
  <GlassMenu :label="queue + (repeat ? ' · 循环' : '')" :items="items" />
</template>
