<script setup>
import { ref } from 'vue'
import { GlassPagination } from '@beiyuan324/vitril'

const page = ref(1)
const chapters = ['序曲', '入夜', '回声']
</script>

<template>
  <div class="chapters">
    <strong aria-live="polite">{{ chapters[page - 1] }}</strong>
    <GlassPagination v-model="page" :page-count="chapters.length" label="章节"
      previous-label="上一章" next-label="下一章" :page-label="n => '第 ' + n + ' 章'" />
  </div>
</template>

<style scoped>
.chapters { display: grid; justify-items: center; gap: 16px; }
</style>
