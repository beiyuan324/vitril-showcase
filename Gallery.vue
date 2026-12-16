<script setup>
import {ref} from 'vue'
import {Bell,Heart} from 'lucide-vue-next'
import {GlassCard,GlassTabs,GlassButton,GlassActionButton,GlassBadge,GlassSlideToConfirm,GlassPopover,GlassDialog,GlassInput,GlassSelect,GlassDateReel,GlassSearch,Switch,Checkbox,RangeSlider} from './vendor/vitril.js'
const props=defineProps(['wall','toast','optics'])
const groups=[
 {value:'base',label:'基础',items:[
 ['GlassButton','玻璃按钮','按住按钮，向外轻拖再松手。'],
 ['GlassTabs','分段选择','点击或用方向键移动高亮。'],
 ['GlassBadge','状态徽标','点击切换可用状态。'],
 ['GlassSlideToConfirm','滑动确认','拖到底完成确认，中途松手回弹。']]},
 {value:'form',label:'表单',items:[
 ['GlassInput','输入框','输入文字，再试试一键清除。'],
 ['GlassSelect','下拉选择','选择一个播放列表。'],
 ['GlassSearch','分组搜索','搜索歌曲名或选择分类。'],
 ['GlassDateReel','时间滚轮','滚动调整小时和分钟。']]},
 {value:'controls',label:'调节',items:[
 ['RangeSlider','范围滑块','拖动滑块，观察透镜的形变。'],
 ['Switch','开关','轻点或拖动开关。'],
 ['Checkbox','复选框','点击文字也能切换状态。'],
 ['GlassActionButton','异步按钮','体验操作从等待到完成的过渡。']]},
 {value:'layers',label:'浮层',items:[
 ['GlassDialog','对话框','打开对话框，试试键盘焦点和 Esc。'],
 ['GlassPopover','气泡卡片','从按钮展开详情。'],
 ['GlassToaster','通知','连续点击叠放通知，左右滑动关闭。'],
 ['GlassCard','玻璃卡片','移动指针，让光线掠过卡片。']]}
]

const category=ref('base'),tab=ref('day'),active=ref(true),fav=ref(false),name=ref(''),playlist=ref('focus'),amount=ref(68),checked=ref(true),enabled=ref(true)
const periods=[{value:'day',label:'日'},{value:'week',label:'周'},{value:'month',label:'月'}]
const lists=[{value:'focus',label:'专注时刻'},{value:'walk',label:'林间漫步'},{value:'sleep',label:'睡前放松'}]
const layers=[{value:'song',label:'歌曲',items:['Blue Hour','Into the Pines','Afterglow'].map(label=>({label,value:label}))},{value:'list',label:'歌单',items:lists}]
function shine(e){
 const box=e.currentTarget.getBoundingClientRect()
 e.currentTarget.style.setProperty('--x',(e.clientX-box.left)+'px')
 e.currentTarget.style.setProperty('--y',(e.clientY-box.top)+'px')
}
const wait=()=>new Promise(resolve=>setTimeout(resolve,1300))
</script>
<template>
<section id="gallery" class="gallery frame">
 <div class="galleryhead">
  <div><h2>组件画廊</h2><p>按住、拖动或轻点，感受玻璃对指尖的回应。</p></div>
  <GlassTabs v-model="category" :options="groups" size="lg" aria-label="组件分类" :render-glass="false"/>
 </div>
 <div class="samples" :key="category+optics">
  <article v-for="([id,title,hint],i) in groups.find(g=>g.value===category).items" :key="id">
   <div class="demoarea" :style="{backgroundImage:'linear-gradient(var(--veil),var(--veil)),url(./'+wall+'.webp)',backgroundPosition:(i%2?'90%':'10%')+' '+(i>1?'83%':'25%')}">
    <div class="inside">
     <GlassButton v-if="id==='GlassButton'" size="lg" icon-position="start" :aria-pressed="fav" @click="fav=!fav">
      <template #icon><Heart :fill="fav?'currentColor':'none'"/></template>{{fav?'已收藏':'收藏'}}
     </GlassButton>
     <GlassTabs v-else-if="id==='GlassTabs'" v-model="tab" size="lg" :options="periods" aria-label="周期"/>
     <button v-else-if="id==='GlassBadge'" class="badge" @click="active=!active"><GlassBadge :text="active?'在线':'离开'" :dot-color="active?'#50fdae':'#ffb466'"/></button>
     <GlassSlideToConfirm v-else-if="id==='GlassSlideToConfirm'" label="滑动确认" pending-label="确认中" success-label="已确认" :on-confirm="wait" :reset-after="1800"/>
     <GlassInput v-else-if="id==='GlassInput'" v-model="name" aria-label="歌单名称" placeholder="歌单名称" clear-label="清除"/>
     <GlassSelect v-else-if="id==='GlassSelect'" v-model="playlist" label="播放列表" :options="lists"/>
     <GlassSearch v-else-if="id==='GlassSearch'" label="搜索" placeholder="搜索歌曲或歌单" :layers="layers" :on-action="item=>toast('已选择 '+item.label)"/>
     <GlassDateReel v-else-if="id==='GlassDateReel'" mode="time" label="提醒时间" default-value="09:30" :hour-cycle="24"/>
     <RangeSlider v-else-if="id==='RangeSlider'" v-model="amount" label="音量"/>
     <Switch v-else-if="id==='Switch'" v-model="enabled" label="自动播放" size="lg"/>
     <Checkbox v-else-if="id==='Checkbox'" v-model="checked" label="记住我的选择"/>
     <GlassActionButton v-else-if="id==='GlassActionButton'" label="试运行" pending-label="运行中" success-label="已完成" :on-action="wait" :reset-after="1800"/>
     <GlassDialog v-else-if="id==='GlassDialog'" trigger="打开对话框" title="键盘导航" description="用 Tab 键在对话框内移动焦点，按 Esc 返回触发按钮。" trigger-size="lg">
      <template #close>知道了</template>
     </GlassDialog>
     <GlassPopover v-else-if="id==='GlassPopover'" label="材质详情"><strong>液态玻璃</strong><p>当前选择了{{optics?'光学折射':'轻量渲染'}}。可以在首屏切换。</p><template #close>关闭</template></GlassPopover>
     <GlassButton v-else-if="id==='GlassToaster'" size="lg" @click="toast('收到一条通知',{description:'来自 Vitril 组件画廊'})">发送通知<template #icon><Bell/></template></GlassButton>
     <GlassCard v-else class="specimen" :tint=".45" @pointermove="shine"><img src="/mark.svg" width="35" alt=""><strong>Vitril</strong></GlassCard>
    </div>
   </div>
   <div class="sampletext"><h3>{{title}}</h3><code>{{id}}</code></div>
   <p>{{hint}}</p>
  </article>
 </div>
</section>
</template>



