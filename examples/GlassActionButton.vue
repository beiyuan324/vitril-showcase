<script setup>
import { GlassActionButton } from '@beiyuan324/vitril'

const save = () => new Promise(resolve => setTimeout(resolve, 1200))
</script>

<template>
  <GlassActionButton label="保存草稿" pending-label="保存中"
    success-label="已保存" :on-action="save" :reset-after="1800" />
</template>
