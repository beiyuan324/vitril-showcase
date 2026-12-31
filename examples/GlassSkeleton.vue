<script setup>
import { ref } from 'vue'
import { GlassSkeleton, Switch } from '@beiyuan324/vitril'

const busy = ref(true)
</script>

<template>
  <div class="loading">
    <div v-if="busy" aria-hidden="true">
      <GlassSkeleton width="11rem" height="18px" animated />
      <GlassSkeleton width="7rem" height="12px" animated />
    </div>
    <div v-else><strong>Blue Hour</strong><small>Vitril Ensemble</small></div>
    <Switch v-model="busy" label="模拟加载" />
  </div>
</template>

<style scoped>
.loading, .loading > div:first-child { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.loading { width: min(100%, 11rem); }
.loading > div:first-child { min-height: max(60px, 2.75rem + 12px); align-content: center; }
</style>
