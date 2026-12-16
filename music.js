import {ref,watch,onScopeDispose} from 'vue'

export const tracks=[
 {name:'Blue Hour',artist:'Vitril Ensemble',base:50,notes:[12,16,19,23,21,19,16,14],bass:[0,-5,-3,-7]},
 {name:'Into the Pines',artist:'Vitril Ensemble',base:53,notes:[19,14,17,12,10,12,14,17],bass:[0,-2,-5,-7]},
 {name:'Afterglow',artist:'Vitril Ensemble',base:48,notes:[24,23,19,14,16,21,19,12],bass:[-3,-7,0,-5]}
]
export const duration=48
// 在设备上合成三首短曲。每两小节更换低音，旋律由带衰减的泛音叠成。
function render(track){
 const ctx=new OfflineAudioContext(2,44100*duration,44100)
 function voice(note,time,length,volume,pan){
  const tone=ctx.createOscillator(),env=ctx.createGain(),pos=ctx.createStereoPanner()
  tone.frequency.value=440*2**((note-69)/12)
  env.gain.setValueAtTime(0,time)
  env.gain.linearRampToValueAtTime(volume,time+Math.min(.35,length/12))
  env.gain.exponentialRampToValueAtTime(.0001,time+length)
  pos.pan.value=pan
  tone.connect(env).connect(pos).connect(ctx.destination)
  tone.start(time);tone.stop(time+length)
 }
 for(let i=0;i<64;i++){
  const t=i*.75,base=track.base+track.bass[Math.floor(i/8)%4]
  if(i%8===0){
   voice(base-12,t,6,.21,0)
   voice(base+7,t,5.8,.12,.34)
   voice(base+12,t,5.8,.1,-.34)
  }
  const n=track.base+track.notes[(i+Math.floor(i/16)*2)%8]
  voice(n,t,Math.min(3.6,duration-t),.14,i%2?.23:-.23)
  voice(n+12,t,1,.023,0)
  if(i<62)voice(n,t+.375,1.1,.032,i%2?-.5:.5)
 }
 return ctx.startRendering()
}

export function useMusic(){
 const index=ref(0),playing=ref(false),seconds=ref(0),volume=ref(62),repeat=ref(false)
 const cache=new Map()
 let ctx,gain,source,start,version=0
 function pause(){
  version++
  if(source){source.onended=null;source.stop();source.disconnect();source=null}
  playing.value=false
 }
 async function play(){
  pause()
  const id=version
  playing.value=true
  try{
   if(!ctx){
    ctx=new AudioContext()
    gain=ctx.createGain()
    gain.gain.value=volume.value/100
    gain.connect(ctx.destination)
   }
   await ctx.resume()
   if(id!==version)return
   const i=index.value
   if(!cache.has(i))cache.set(i,render(tracks[i]))
   const buffer=await cache.get(i)
   if(id!==version)return
   source=ctx.createBufferSource()
   source.buffer=buffer
   source.connect(gain)
   source.onended=()=>change(repeat.value?0:1)
   if(seconds.value>=duration)seconds.value=0
   start=ctx.currentTime-seconds.value
   source.start(0,seconds.value)
  }catch(error){
   pause()
   throw error
  }
 }
 function change(delta){
  index.value=(index.value+delta+tracks.length)%tracks.length
  seek(0)
 }
 function seek(value){
  seconds.value=value
  if(playing.value)play()
 }
 watch(volume,v=>gain?.gain.setTargetAtTime(v/100,ctx.currentTime,.02))
 const timer=setInterval(()=>{if(source)seconds.value=Math.min(duration,ctx.currentTime-start)},150)
 onScopeDispose(()=>{pause();clearInterval(timer);ctx?.close()})
 return {index,playing,volume,seconds,repeat,change,seek,toggle:()=>playing.value?pause():play()}
}
