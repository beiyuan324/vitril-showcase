<script setup>
import { ref } from 'vue'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@beiyuan324/vitril'

const zoom = ref(100)
</script>

<template>
  <GlassButtonGroup material="clear" aria-label="缩放比例">
    <GlassButtonGroupItem aria-label="缩小" :disabled="zoom <= 50" @click="zoom -= 10">−</GlassButtonGroupItem>
    <GlassButtonGroupSeparator />
    <GlassButtonGroupItem aria-label="恢复原始比例" @click="zoom = 100">{{ zoom }}%</GlassButtonGroupItem>
    <GlassButtonGroupSeparator />
    <GlassButtonGroupItem aria-label="放大" :disabled="zoom >= 200" @click="zoom += 10">+</GlassButtonGroupItem>
  </GlassButtonGroup>
</template>
