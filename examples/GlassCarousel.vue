<script setup>
import { GlassCarousel } from '@beiyuan324/vitril'

const slides = [
  { id: 'lake', title: '湖畔', color: 'linear-gradient(155deg, #70c4e9, #123d66)' },
  { id: 'pine', title: '松林', color: 'linear-gradient(155deg, #8ec9ac, #123833)' },
  { id: 'dusk', title: '日落', color: 'linear-gradient(155deg, #ffc181, #873d30)' },
]
</script>

<template>
  <GlassCarousel :slides="slides" height="8rem" fade bend />
</template>
