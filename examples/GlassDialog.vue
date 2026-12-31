<script setup>
import { ref } from 'vue'
import { GlassDialog, GlassInput, GlassButton } from '@beiyuan324/vitril'

const title = ref('林间漫步')
const draft = ref(title.value)
</script>

<template>
  <GlassDialog :trigger="title" title="重命名歌单" description="输入新名称，按 Esc 放弃修改。"
    @update:open="open => { if (open) draft = title }">
    <GlassInput v-model="draft" style="width: 100%" aria-label="歌单名称" :maxlength="12" clear-label="清空" />
    <template #close>取消</template>
    <template #footer="{ close }">
      <GlassButton variant="primary" :disabled="!draft.trim()" @click="title = draft.trim(); close()">保存</GlassButton>
    </template>
  </GlassDialog>
</template>
