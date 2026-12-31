<script setup>
import { ref } from 'vue'
import { GlassReveal } from '@beiyuan324/vitril'

const shown = ref(false)
</script>

<template>
  <button class="queue" type="button" aria-label="播放队列" :aria-expanded="shown" @click="shown = !shown">
    <GlassReveal :shown="shown" word="播放队列" keep>
      <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M2 4h14M2 9h14M2 14h9" />
      </svg>
    </GlassReveal>
  </button>
</template>

<style scoped>
.queue {
  display: grid;
  place-items: center;
  min-height: 48px;
  padding: 0 16px;
  border: 1px solid #ffffff70;
  border-radius: 99px;
  color: inherit;
  background: #ffffff26;
  backdrop-filter: blur(14px);
  cursor: pointer;
  font: inherit;
}
</style>
