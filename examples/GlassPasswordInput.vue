<script setup>
import { ref } from 'vue'
import { GlassPasswordInput } from '@beiyuan324/vitril'

const code = ref('')
</script>

<template>
  <GlassPasswordInput v-model="code" aria-label="演示口令" autocomplete="new-password"
    placeholder="输入演示口令" reveal-label="显示口令" />
</template>
