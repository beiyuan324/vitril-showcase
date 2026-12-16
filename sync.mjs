// 从同级的私有工作区生成可公开部署的浏览器模块。只输出压缩代码和许可声明。
import {readFileSync,writeFileSync} from 'node:fs'
import {resolve} from 'node:path'

import {createRequire} from 'node:module'
const root=resolve(process.env.VITRIL_ROOT || '../Vitril')
const require=createRequire(resolve(root,'package.json'))
const {build}=require('vite')
const entry=resolve(root,'showcase.js').replaceAll('\\','/')
const selection='GlassButton,GlassActionButton,GlassCard,GlassTabs,GlassBadge,GlassSlideToConfirm,GlassToaster,createToaster,GlassPopover,GlassDialog,GlassInput,GlassSelect,GlassDateReel,GlassSearch,RangeSlider,Switch,Checkbox,setGlassRendering'

const result=await build({
 root,configFile:resolve(root,'vite.config.ts'),base:'./',publicDir:false,
 plugins:[{name:'showcase',enforce:'pre',
  resolveId(id){if(id.endsWith('showcase.js'))return entry},
  load(id){
   if(id===entry)return "import './src/styles.css';export {"+selection+"} from './src/components/liquid-glass/index.ts'"
   if(id.endsWith('/src/styles.css'))return readFileSync(id,'utf8').replace(/@import '@fontsource.*?';/g,'').replace("import 'tailwindcss';","import 'tailwindcss' source(none);\n@source './components/liquid-glass';")
  }}],
 build:{write:false,manifest:false,lib:{entry,formats:['es']},rollupOptions:{external:['vue'],output:{inlineDynamicImports:true}}}
})
const output=result[0].output
const js=output.find(x=>x.type==='chunk')
const css=output.find(x=>x.fileName.endsWith('.css'))
const {transform}=require('esbuild')
const min=await transform(js.code,{minify:true,format:'esm',legalComments:'none'})
writeFileSync('vendor/vitril.js',min.code)
writeFileSync('vendor/vitril.css',css.source)
const read=file=>readFileSync(resolve(root,file),'utf8')
const credits=read('packages/vue/credits.txt').split('Counter redistribution review')[0]
writeFileSync('public/NOTICE.txt',[credits,read('LICENSE'),read('scripts/reka-bridge-notices.txt'),read('THIRD_PARTY_NOTICES.txt'),read('node_modules/vue/LICENSE'),readFileSync('node_modules/lucide-vue-next/LICENSE','utf8')].join('\n'))



