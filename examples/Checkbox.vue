<script setup>
import { ref } from 'vue'
import { Checkbox } from '@beiyuan324/vitril'

const selected = ref(['原声'])
</script>

<template>
  <div class="choices">
    <Checkbox v-for="tag in ['原声', '电子', '爵士']" :key="tag" :label="tag"
      v-model="selected" :value="tag" />
  </div>
</template>

<style scoped>
.choices { display: flex; flex-wrap: wrap; gap: 12px; }
</style>
