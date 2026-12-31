<script setup>
import { ref } from 'vue'
import { GlassTable, GlassButton } from '@beiyuan324/vitril'

const reverse = ref(false)
const columns = [
  { key: 'name', label: '曲目', rowHeader: true },
  { key: 'tempo', label: 'BPM', align: 'end' },
]
const rows = [{ name: 'Lake', tempo: 76 }, { name: 'Echo', tempo: 112 }]
</script>

<template>
  <div class="tempo">
    <GlassTable caption="节拍列表" density="compact" :columns="columns"
      :rows="reverse ? [...rows].reverse() : rows" :row-key="row => row.name" />
    <GlassButton size="sm" @click="reverse = !reverse">{{ reverse ? '从慢到快' : '从快到慢' }}</GlassButton>
  </div>
</template>

<style scoped>
.tempo { width: 100%; display: grid; gap: 10px; }
button { justify-self: center; }
</style>
