<script setup>
import { ref } from 'vue'
import { GlassNumberInput, GlassFormField } from '@beiyuan324/vitril'

const minutes = ref(30)
</script>

<template>
  <GlassFormField v-slot="{ attrs }" label="专注时长（分钟）">
    <GlassNumberInput v-bind="attrs" v-model="minutes" :min="5" :max="90" :step="5" clamp-on-blur />
  </GlassFormField>
</template>
