<script setup>
import {ref,computed,watchEffect,watch} from 'vue'
import {Sun,Moon,Heart,Play,Pause,SkipBack,SkipForward,Repeat1,Volume2,VolumeX,ArrowDown,ArrowUpRight,Music2,SlidersHorizontal,Settings2,ArrowUp,Blend,SunMedium,AudioLines} from 'lucide-vue-next'
import {GlassCard,GlassTabs,GlassButton,RangeSlider,Switch,GlassToaster,createToaster,setGlassRendering} from '@beiyuan324/vitril'
import Gallery from './Gallery.vue'
import {useMusic,tracks,duration} from './music.js'
const repo='https://github.com/beiyuan324/vitril-showcase'
const scenes=[{value:'play',label:'播放器',icon:Music2},{value:'mix',label:'控制中心',icon:SlidersHorizontal},{value:'style',label:'外观',icon:Settings2}]
const walls=[{value:'alpine',label:'暮色雪山'},{value:'moss',label:'苔原晨光'}]
const scene=ref('play'),wall=ref('alpine'),light=ref(false),blur=ref(22),brightness=ref(100),opacity=ref(36)
const webgl=!!document.createElement('canvas').getContext('webgl2')
const optics=ref(false),toast=createToaster()
const {index,playing,seconds,volume,repeat,change,seek,toggle}=useMusic()
const track=computed(()=>tracks[index.value])
const liked=ref([false,false,false])
const lastVolume=ref(62)
function mute(){
 if(volume.value){lastVolume.value=volume.value;volume.value=0}
 else volume.value=lastVolume.value
}
function reset(){
 wall.value='alpine';blur.value=22;brightness.value=100;opacity.value=36;light.value=false
}
watchEffect(()=>document.documentElement.dataset.theme=light.value?'light':'dark')
watch(optics,on=>setGlassRendering(on?'optical':'performance'),{immediate:true,flush:'sync'})
const clock=t=>'0:'+String(Math.floor(t)).padStart(2,'0')
</script>

<template>
<a href="#gallery" class="skip">跳到组件画廊</a>
<main>
 <section id="top" class="hero" :style="{'--blur':blur+'px','--tint':opacity/100}">
  <img v-for="item in walls" :key="item.value" class="land" :class="{visible:wall===item.value}" :src="'./'+item.value+'.webp'" :style="{filter:'brightness('+brightness+'%)'}" alt="">
  <header class="frame">
   <a href="#top" class="brand"><img src="/mark.svg" width="35" alt="">Vitril</a>
   <nav><a href="#stage">实景体验</a><a href="#gallery">组件画廊</a></nav>
   <div class="actions">
    <button class="round" :aria-label="light?'切换深色':'切换浅色'" @click="light=!light"><Moon v-if="light"/><Sun v-else/></button>
    <a class="repo" :href="repo" target="_blank" rel="noopener">GitHub <ArrowUpRight :size="16"/></a>
   </div>
  </header>
  <div id="stage" class="stage">
   <div class="intro"><h1>Vitril</h1><p>为 Vue 3 打造的液态玻璃组件库</p></div>
   <div class="instrument" :key="optics">
    <GlassCard class="panel" :render-glass="false" :shadow="false">
     <div :key="scene" class="scene">
      <template v-if="scene==='play'">
       <div class="now">
        <div class="art" :class="'art'+index" :key="index"><i></i><b></b></div>
        <div class="track" aria-live="polite"><strong>{{track.name}}</strong><span>{{track.artist}}</span></div>
        <div v-if="playing" class="meter" aria-hidden="true"><i v-for="i in 5" :key="i" :style="{'--i':i}"/></div>
        <button class="round heart" :aria-pressed="liked[index]" aria-label="收藏歌曲" @click="liked[index]=!liked[index]"><Heart :fill="liked[index]?'currentColor':'none'"/></button>
       </div>
       <div class="timeline">
        <RangeSlider label="" aria-label="播放进度" :model-value="seconds" @update:model-value="seek" :max="duration" :step=".1" :show-value="false" size="sm" :color="light?'#185892':'#f9fcff'" :theme="light?'light':'dark'"/>
        <div><span>{{clock(seconds)}}</span><span>{{clock(duration)}}</span></div>
       </div>
       <div class="transport">
        <button class="round" aria-label="单曲循环" :aria-pressed="repeat" @click="repeat=!repeat"><Repeat1/></button>
        <button class="round skiptrack" aria-label="上一首" @click="change(-1)"><SkipBack/></button>
        <GlassButton class="play" :aria-label="playing?'暂停':'播放'" @click="toggle"><Pause v-if="playing"/><Play v-else/></GlassButton>
        <button class="round skiptrack" aria-label="下一首" @click="change(1)"><SkipForward/></button>
        <button class="round" :aria-label="volume?'静音':'取消静音'" @click="mute"><Volume2 v-if="volume"/><VolumeX v-else/></button>
       </div>
      </template>
      <template v-else-if="scene==='mix'">
       <div class="pair"><strong>控制中心</strong><button class="round" aria-label="播放器" @click="scene='play'"><AudioLines/></button></div>
       <div class="mix"><SunMedium/><RangeSlider v-model="brightness" aria-label="背景亮度" label="" :min="35" :max="125" :show-value="false"/><span>{{brightness}}%</span></div>
       <div class="mix"><Volume2/><RangeSlider v-model="volume" aria-label="音量" label="" :show-value="false"/><span>{{volume}}%</span></div>
       <div class="pair"><span>单曲循环</span><Switch v-model="repeat" label="" aria-label="单曲循环"/></div>
      </template>
      <template v-else>
       <div class="pair"><strong>玻璃外观</strong><button class="reset" @click="reset">恢复默认</button></div>
       <div class="mix"><span>模糊</span><RangeSlider v-model="blur" label="" aria-label="模糊" :max="48" :show-value="false"/><span>{{blur}}px</span></div>
       <div class="mix"><span>着色</span><RangeSlider v-model="opacity" label="" aria-label="着色" :min="12" :max="80" :show-value="false"/><span>{{opacity}}%</span></div>
       <div class="pair"><span>浅色模式</span><Switch v-model="light" label="" aria-label="浅色模式"/></div>
      </template>
     </div>
    </GlassCard>
    <GlassTabs v-model="scene" class="scenes" size="lg" :options="scenes" aria-label="体验场景" :render-glass="false">
     <template #option="{option}"><span class="tabcontent"><component :is="option.icon"/>{{option.label}}</span></template>
    </GlassTabs>
   </div>
  </div>
  <div class="frame tools">
   <div class="walls">
    <button v-for="item in walls" :key="item.value" :aria-pressed="wall===item.value" :aria-label="item.label" @click="wall=item.value"><img :src="'./'+item.value+'.webp'" alt=""></button>
    <span>{{walls.find(x=>x.value===wall).label}}</span>
   </div>
   <a href="#gallery" class="down">探索组件 <ArrowDown :size="17"/></a>
   <div class="optics"><Blend :size="18"/><Switch v-model="optics" :disabled="!webgl" :label="webgl?'光学折射':'当前不支持 WebGL 2'" label-side="left" size="sm"/></div>
  </div>
 </section>
 <Gallery :toast="toast" :wall="wall" :optics="optics"/>
</main>
<footer class="frame"><a class="brand" href="#top"><img src="/mark.svg" alt="" width="29">Vitril</a><a href="./NOTICE.txt">开源许可</a><a :href="repo">GitHub ↗</a><a href="#top" aria-label="返回顶部"><ArrowUp :size="18"/></a></footer>
<GlassToaster portal-to="#liquid-glass-overlays" :toaster="toast" side="bottom" align="center"/>
</template>


