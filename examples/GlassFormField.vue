<script setup>
import { computed, ref } from 'vue'
import { GlassFormField, GlassInput } from '@beiyuan324/vitril'

const alias = ref('')
const error = computed(() => alias.value && alias.value.trim().length < 2 ? '昵称至少需要两个字' : '')
</script>

<template>
  <GlassFormField v-slot="{ attrs }" label="昵称" required :error="error" announce-errors>
    <GlassInput v-bind="attrs" v-model="alias" placeholder="至少两个字" clear-label="清除" />
  </GlassFormField>
</template>
