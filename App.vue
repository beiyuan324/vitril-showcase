<script setup>
import { computed, onScopeDispose, ref, watch, watchEffect } from 'vue'
import {
  ArrowDown, ArrowUp, ArrowUpRight, AudioLines, Blend, Heart, ImagePlus, ListMusic,
  Moon, Music2, Pause, Play, Repeat1, RotateCcw, Settings2, SkipBack, SkipForward,
  SlidersHorizontal, Sun, Volume2, VolumeX,
} from 'lucide-vue-next'
import {
  GlassButton, GlassCard, GlassFileUpload, GlassPopover, GlassTabs,
  RangeSlider, Switch, setGlassRendering,
} from '@beiyuan324/vitril'
import { samples } from './catalog.js'
import { useMusic, tracks, duration } from './music.js'
import Gallery from './Gallery.vue'

const repo = 'https://github.com/beiyuan324/vitril'
const scenes = [
  { value: 'play', label: '播放器', icon: Music2 },
  { value: 'mix', label: '控制中心', icon: SlidersHorizontal },
  { value: 'style', label: '外观', icon: Settings2 },
]
const scene = ref('play')
const light = ref(false)
const blur = ref(22)
const brightness = ref(100)
const tint = ref(36)
const optics = ref(false)
const webgl = !!document.createElement('canvas').getContext('webgl2')

watchEffect(() => { document.documentElement.dataset.theme = light.value ? 'light' : 'dark' })
watch(optics, enabled => setGlassRendering(enabled ? 'optical' : 'performance'), {
  immediate: true, flush: 'sync',
})

const landscapes = [
  { label: '暮色雪山', src: import.meta.env.BASE_URL + 'alpine.webp' },
  { label: '苔原晨光', src: import.meta.env.BASE_URL + 'moss.webp' },
]
const custom = ref('')
const walls = computed(() => custom.value
  ? [...landscapes, { label: '本地图片', src: custom.value }]
  : landscapes)
const wallpaper = ref(0)
const wall = computed(() => walls.value[wallpaper.value])
const picker = ref(false)
const reading = ref(false)
const imageError = ref('')
async function chooseWall({ accepted, rejected }) {
  imageError.value = ''
  if (rejected.length) {
    imageError.value = { type: '请选择 JPG、PNG 或 WebP 图片。', size: '图片不能超过 10 MB。', count: '每次只选一张图片。' }[rejected[0].reason]
    return
  }
  const image = new Image()
  image.src = URL.createObjectURL(accepted[0])
  reading.value = true
  try {
    await image.decode()
  } catch {
    URL.revokeObjectURL(image.src)
    imageError.value = '无法读取这张图片，请换一张。'
    return
  } finally {
    reading.value = false
  }
  if (custom.value) URL.revokeObjectURL(custom.value)
  custom.value = image.src
  wallpaper.value = landscapes.length
  picker.value = false
}
onScopeDispose(() => { if (custom.value) URL.revokeObjectURL(custom.value) })

function resetAppearance() {
  wallpaper.value = 0
  blur.value = 22
  brightness.value = 100
  tint.value = 36
  light.value = false
}

const { index, playing, seconds, volume, repeat, change, seek, toggle } = useMusic()
const track = computed(() => tracks[index.value])
const liked = ref(tracks.map(() => false))
const queue = ref(false)
const lastVolume = ref(62)
function mute() {
  if (volume.value) {
    lastVolume.value = volume.value
    volume.value = 0
  } else volume.value = lastVolume.value
}
function selectSong(i) {
  if (i !== index.value) change(i - index.value)
  if (!playing.value) toggle()
  queue.value = false
}
const clock = time => '0:' + String(Math.floor(time)).padStart(2, '0')
</script>

<template>
  <a href="#gallery" class="skip">跳到组件画廊</a>
  <main>
    <section id="top" class="hero" :class="{ 'custom-wall': wall.src === custom }" :style="{ '--blur': blur + 'px', '--tint': tint / 100 }">
      <img v-for="(item, i) in walls" :key="item.src" class="land" :class="{ visible: wallpaper === i }"
        :src="item.src" :style="{ filter: 'brightness(' + brightness + '%)' }" alt="">
      <header class="frame masthead">
        <a href="#top" class="brand"><img src="/mark.svg" width="35" alt="">Vitril</a>
        <nav aria-label="主导航">
          <a href="#stage">实景体验</a>
          <a href="#gallery">组件画廊</a>
          <a :href="repo + '#安装'" target="_blank" rel="noopener">安装指南 <ArrowUpRight :size="15" /></a>
        </nav>
        <div class="actions">
          <button class="round" :aria-label="light ? '切换深色' : '切换浅色'" @click="light = !light">
            <Moon v-if="light" /><Sun v-else />
          </button>
          <a class="repo" :href="repo" target="_blank" rel="noopener">GitHub <ArrowUpRight :size="16" /></a>
        </div>
      </header>

      <div id="stage" class="frame stage">
        <div class="intro">
          <h1>Vitril</h1>
          <p>Vue 3 液态玻璃组件库</p>
          <a class="explore" href="#gallery">探索 {{ samples.length }} 个组件 <ArrowDown :size="18" /></a>
        </div>
        <div class="instrument">
          <GlassCard class="panel" :render-glass="false" :shadow="false">
            <div :key="scene + optics" class="scene">
              <template v-if="scene === 'play'">
                <div class="now">
                  <div :key="index" :class="['album', 'art' + index, { spinning: playing }]" aria-hidden="true">
                    <div class="record"></div>
                    <div class="art"><i></i><b></b></div>
                  </div>
                  <div class="track" aria-live="polite">
                    <strong>{{ track.name }}</strong><span>{{ track.artist }}</span>
                  </div>
                  <button class="round heart" :aria-pressed="liked[index]" aria-label="收藏歌曲"
                    @click="liked[index] = !liked[index]">
                    <Heart :fill="liked[index] ? 'currentColor' : 'none'" />
                  </button>
                </div>
                <div class="timeline">
                  <RangeSlider label="" aria-label="播放进度" :model-value="seconds" @update:model-value="seek"
                    :max="duration" :step=".1" :show-value="false" size="sm" :color="light ? '#185892' : '#f9fcff'"
                    :theme="light ? 'light' : 'dark'" />
                  <div class="time"><span>{{ clock(seconds) }}</span><span>{{ clock(duration) }}</span></div>
                </div>
                <div class="transport">
                  <button class="round" aria-label="单曲循环" :aria-pressed="repeat" @click="repeat = !repeat"><Repeat1 /></button>
                  <button class="round skiptrack" aria-label="上一首" @click="change(-1)"><SkipBack /></button>
                  <GlassButton class="play" :aria-label="playing ? '暂停' : '播放'" @click="toggle">
                    <Pause v-if="playing" /><Play v-else />
                  </GlassButton>
                  <button class="round skiptrack" aria-label="下一首" @click="change(1)"><SkipForward /></button>
                  <GlassPopover v-model:open="queue" icon-only label="播放列表" over="none" side="top" :side-offset="8">
                    <template #trigger><ListMusic :size="21" /></template>
                    <button v-for="(song, i) in tracks" :key="song.name" class="song"
                      :aria-current="i === index ? 'true' : undefined" @click="selectSong(i)">
                      <AudioLines v-if="i === index" :size="18" /><Music2 v-else :size="18" />
                      {{ song.name }} <span>{{ clock(duration) }}</span>
                    </button>
                  </GlassPopover>
                </div>
              </template>

              <template v-else-if="scene === 'mix'">
                <div class="pair">
                  <strong>控制中心</strong>
                  <button class="round" :aria-label="playing ? '暂停' : '播放'" @click="toggle">
                    <Pause v-if="playing" /><Play v-else />
                  </button>
                </div>
                <div class="mix">
                  <Sun :size="21" />
                  <RangeSlider v-model="brightness" aria-label="背景亮度" label="" :min="35" :max="125" :show-value="false" />
                  <span>{{ brightness }}%</span>
                </div>
                <div class="mix">
                  <button class="round" :aria-label="volume ? '静音' : '取消静音'" @click="mute">
                    <Volume2 v-if="volume" /><VolumeX v-else />
                  </button>
                  <RangeSlider v-model="volume" aria-label="音量" label="" :show-value="false" />
                  <span>{{ volume }}%</span>
                </div>
                <div class="pair"><span>单曲循环</span><Switch v-model="repeat" label="" aria-label="单曲循环" /></div>
              </template>

              <template v-else>
                <div class="pair">
                  <strong>玻璃外观</strong>
                  <button class="reset" @click="resetAppearance"><RotateCcw :size="14" /> 恢复默认</button>
                </div>
                <div class="mix"><span>模糊</span><RangeSlider v-model="blur" label="" aria-label="模糊" :max="48" :show-value="false" /><span>{{ blur }}px</span></div>
                <div class="mix"><span>着色</span><RangeSlider v-model="tint" label="" aria-label="着色" :min="12" :max="80" :show-value="false" /><span>{{ tint }}%</span></div>
                <div class="pair"><span>浅色模式</span><Switch v-model="light" label="" aria-label="浅色模式" /></div>
              </template>
            </div>
          </GlassCard>
          <GlassTabs :key="optics" v-model="scene" class="scenes" size="lg" :options="scenes" aria-label="体验场景">
            <template #option="{ option }">
              <span class="tabcontent"><component :is="option.icon" />{{ option.label }}</span>
            </template>
          </GlassTabs>
        </div>
      </div>

      <div class="frame tools">
        <div class="walls">
          <button v-for="(item, i) in walls" :key="item.src" :aria-pressed="wallpaper === i"
            :aria-label="item.label" @click="wallpaper = i"><img :src="item.src" alt=""></button>
          <GlassPopover v-model:open="picker" icon-only label="添加本地背景" side="top" over="none" :side-offset="12">
            <template #trigger><ImagePlus :size="20" /></template>
            <GlassFileUpload label="选择或拖入背景图片" description="JPG、PNG、WebP，最大 10 MB。图片仅在本机使用。"
              accept="image/jpeg,image/png,image/webp" drop :disabled="reading" :max-bytes="10 * 1024 * 1024" @select="chooseWall" />
            <p v-if="imageError" role="alert">{{ imageError }}</p>
            <template #close>关闭</template>
          </GlassPopover>
          <span>{{ wall.label }}</span>
        </div>
        <a href="#gallery" class="down" aria-label="浏览组件画廊"><ArrowDown :size="20" /></a>
        <div class="optics">
          <Blend :size="18" />
          <Switch v-model="optics" :disabled="!webgl" :label="webgl ? '光学折射' : '不支持 WebGL 2'" label-side="left" size="sm" />
        </div>
      </div>
    </section>

    <Gallery v-model:optics="optics" v-model:light="light" :wall="wall.src" :webgl="webgl"
      :playing="playing" :song="track.name" @toggle="toggle" />
  </main>
  <footer class="frame">
    <a class="brand" href="#top"><img src="/mark.svg" alt="" width="29">Vitril</a>
    <a href="./NOTICE.txt">开源许可</a>
    <a href="https://github.com/beiyuan324/vitril-showcase">体验站源码 <ArrowUpRight :size="15" /></a>
    <a href="#top" aria-label="返回顶部"><ArrowUp :size="18" /></a>
  </footer>
</template>
