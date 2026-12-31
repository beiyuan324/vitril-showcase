<script setup>
import { GlassSlideToConfirm } from '@beiyuan324/vitril'

const confirm = () => new Promise(resolve => setTimeout(resolve, 900))
</script>

<template>
  <GlassSlideToConfirm label="滑动解锁" pending-label="解锁中"
    success-label="已解锁" :on-confirm="confirm" :reset-after="1800" />
</template>
