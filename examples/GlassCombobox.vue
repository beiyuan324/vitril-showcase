<script setup>
import { ref } from 'vue'
import { GlassCombobox } from '@beiyuan324/vitril'

const place = ref(null)
const options = ['上海', '北京', '杭州', '成都', '青岛', '青州', '南京'].map(label => ({ value: label, label }))
</script>

<template>
  <GlassCombobox v-model="place" label="演出城市" :options="options"
    placeholder="输入「青」试试" trigger-label="展开城市列表" empty-label="没有匹配的城市" />
</template>
