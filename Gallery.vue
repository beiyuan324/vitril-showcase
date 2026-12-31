<script setup>
import { computed, ref, watch } from 'vue'
import { ArrowUp, Code2, Copy, Moon, Pause, Play, Sun } from 'lucide-vue-next'
import { GlassButton, GlassDialog, GlassEmpty, GlassPagination, GlassSearch, GlassTabs, Switch } from '@beiyuan324/vitril'
import { version } from '@beiyuan324/vitril/package.json'
import { categories, samples } from './catalog.js'

defineProps({
  wall: String,
  webgl: Boolean,
  playing: Boolean,
  song: String,
})
defineEmits(['toggle'])
const optics = defineModel('optics')
const light = defineModel('light')

// 预览和可复制的源码取自同一个 Vue 文件。
const demos = import.meta.glob('./examples/*.vue', { eager: true, import: 'default' })
const sources = import.meta.glob('./examples/*.vue', { eager: true, query: '?raw', import: 'default' })
const tabs = [{ value: '', label: '全部' }, ...categories.map(({ label }) => ({ value: label, label }))]
const category = ref('')
const query = ref('')
const page = ref(1)
const heading = ref(null)
const pageSize = categories.length
const results = computed(() => {
  const term = query.value.trim().toLowerCase()
  return samples.filter(({ id, title, category: group }) =>
    (!category.value || category.value === group) && (id + ' ' + title + ' ' + group).toLowerCase().includes(term),
  )
})
const visible = computed(() => results.value.slice((page.value - 1) * pageSize, page.value * pageSize))
watch(query, () => {
  category.value = ''
  page.value = 1
})
watch(category, () => { page.value = 1 })

function turnPage(value) {
  page.value = value
  heading.value.focus({ preventScroll: true })
  heading.value.scrollIntoView({ block: 'start' })
}

const feedback = ref('')
async function copySource(id) {
  try {
    await navigator.clipboard.writeText(sources['./examples/' + id + '.vue'])
    feedback.value = '已复制'
  } catch {
    feedback.value = '请选中代码手动复制'
  }
}
</script>

<template>
  <section id="gallery" class="gallery frame">
    <div class="galleryhead">
      <h2 ref="heading" tabindex="-1">组件画廊 <sup aria-live="polite">{{ results.length }}</sup></h2>
      <div class="gallerytools">
        <button class="mini" :aria-label="(playing ? '暂停 ' : '播放 ') + song" @click="$emit('toggle')">
          <Pause v-if="playing" :size="15" /><Play v-else :size="15" /><span>{{ song }}</span>
        </button>
        <Switch v-model="optics" :disabled="!webgl" :label="webgl ? '光学折射' : '不支持 WebGL 2'" label-side="left" size="sm" />
        <button class="round" :aria-label="light ? '切换深色' : '切换浅色'" @click="light = !light">
          <Moon v-if="light" /><Sun v-else />
        </button>
        <a class="round" href="#top" aria-label="返回实景体验"><ArrowUp /></a>
      </div>
    </div>

    <div class="filters">
      <GlassTabs v-model="category" :options="tabs" aria-label="组件分类" :render-glass="false" size="lg" />
      <div class="searchbox">
        <GlassSearch :key="optics" v-model="query" filter-only label="搜索组件" clear-label="清除搜索"
          placeholder="搜索中文名或组件名" />
      </div>
    </div>

    <div v-if="visible.length" class="samples"
      :style="{ '--wall': 'url(' + wall + ')', '--wall-size': wall.startsWith('blob:') ? 'cover' : 'auto 160%' }">
      <article v-for="sample in visible" :key="sample.id" class="sample">
        <div class="demoarea">
          <div class="inside" :key="optics">
            <component :is="demos['./examples/' + sample.id + '.vue']" />
          </div>
        </div>
        <div class="sampletext">
          <h3>{{ sample.title }} <code>{{ sample.id }}</code></h3>
          <GlassDialog :key="optics" :trigger="sample.title + '源码'" :title="sample.id + '.vue'"
            max-width="46rem"
            trigger-size="sm" @update:open="feedback = ''">
            <template #trigger>
              <Code2 :size="16" aria-hidden="true" /><span>源码<span class="visually-hidden">，{{ sample.title }}</span></span>
            </template>
            <template #description>
              从 <a class="package-link" href="https://github.com/users/beiyuan324/packages/npm/package/vitril"
                target="_blank" rel="noopener">GitHub Packages</a> 安装 <code>@beiyuan324/vitril@{{ version }}</code>，在应用入口引入 <code>@beiyuan324/vitril/style.css</code>。
            </template>
            <pre class="source" tabindex="0"><code>{{ sources['./examples/' + sample.id + '.vue'] }}</code></pre>
            <template #footer>
              <span class="copy-feedback" role="status">{{ feedback }}</span>
              <GlassButton variant="primary" @click="copySource(sample.id)">
                <template #icon><Copy /></template>复制代码
              </GlassButton>
            </template>
            <template #close>关闭</template>
          </GlassDialog>
        </div>
        <p>{{ sample.hint }}</p>
      </article>
    </div>
    <GlassEmpty v-else title="没有找到组件" description="换个关键词，或查看全部组件。" announce>
      <template #actions>
        <GlassButton @click="query = ''; category = ''">查看全部</GlassButton>
      </template>
    </GlassEmpty>
    <GlassPagination v-if="results.length > pageSize" class="pages" :model-value="page"
      :page-count="Math.ceil(results.length / pageSize)" label="组件画廊分页"
      previous-label="上一页" next-label="下一页" :page-label="n => '第 ' + n + ' 页'" @update:model-value="turnPage" />
  </section>
</template>
